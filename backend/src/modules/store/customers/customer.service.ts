import { prisma } from '../../../config/prisma.config';
import { ApiError } from '../../../utils/api-error';
import { createPaginatedResult, getPaginationOptions } from '../../../utils/pagination';
import { StoreCurrency, StorePaymentStatus } from '../store.types';

export class StoreCustomerService {
  static async listCustomers(params: {
    page?: number;
    limit?: number;
    search?: string;
  }) {
    const { page, limit, skip } = getPaginationOptions({
      page: params.page ?? 1,
      limit: params.limit ?? 20,
    });

    const orders = await prisma.storeOrder.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        customerName: true,
        customerEmail: true,
        customerPhone: true,
        customerCountry: true,
        currency: true,
        totalMinor: true,
        paymentStatus: true,
        createdAt: true,
      },
    });

    const map = new Map<
      string,
      {
        email: string;
        name: string;
        phone: string;
        country: string;
        totalOrders: number;
        paidOrders: number;
        totalPaidEgpMinor: number;
        totalPaidUsdMinor: number;
        lastPurchaseAt: Date;
      }
    >();

    for (const o of orders) {
      const key = o.customerEmail.toLowerCase();
      const existing = map.get(key);
      if (!existing) {
        map.set(key, {
          email: o.customerEmail,
          name: o.customerName,
          phone: o.customerPhone,
          country: o.customerCountry,
          totalOrders: 1,
          paidOrders: o.paymentStatus === StorePaymentStatus.PAID ? 1 : 0,
          totalPaidEgpMinor:
            o.paymentStatus === StorePaymentStatus.PAID &&
            o.currency === StoreCurrency.EGP
              ? o.totalMinor
              : 0,
          totalPaidUsdMinor:
            o.paymentStatus === StorePaymentStatus.PAID &&
            o.currency === StoreCurrency.USD
              ? o.totalMinor
              : 0,
          lastPurchaseAt: o.createdAt,
        });
      } else {
        existing.totalOrders += 1;
        if (o.paymentStatus === StorePaymentStatus.PAID) {
          existing.paidOrders += 1;
          if (o.currency === StoreCurrency.EGP) {
            existing.totalPaidEgpMinor += o.totalMinor;
          }
          if (o.currency === StoreCurrency.USD) {
            existing.totalPaidUsdMinor += o.totalMinor;
          }
        }
      }
    }

    let customers = Array.from(map.values());
    if (params.search) {
      const q = params.search.trim().toLowerCase();
      customers = customers.filter(
        c =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q),
      );
    }

    const total = customers.length;
    const paged = customers.slice(skip, skip + limit);
    return createPaginatedResult(paged, page, limit, total);
  }

  static async getCustomerDetail(email: string) {
    const normalized = decodeURIComponent(email).trim().toLowerCase();
    const orders = await prisma.storeOrder.findMany({
      where: { customerEmail: normalized },
      orderBy: { createdAt: 'desc' },
      include: {
        items: true,
      },
    });

    if (orders.length === 0) {
      throw ApiError.notFound('Customer not found');
    }

    const latest = orders[0]!;
    let totalPaidEgpMinor = 0;
    let totalPaidUsdMinor = 0;

    for (const o of orders) {
      if (o.paymentStatus === StorePaymentStatus.PAID) {
        if (o.currency === StoreCurrency.EGP) totalPaidEgpMinor += o.totalMinor;
        if (o.currency === StoreCurrency.USD) totalPaidUsdMinor += o.totalMinor;
      }
    }

    return {
      email: latest.customerEmail,
      name: latest.customerName,
      phone: latest.customerPhone,
      country: latest.customerCountry,
      totalOrders: orders.length,
      totalPaidEgpMinor,
      totalPaidUsdMinor,
      lastPurchaseAt: latest.createdAt,
      orders: orders.map(({ accessTokenHash: _h, ...safe }) => safe),
    };
  }
}
