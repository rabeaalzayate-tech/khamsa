import { Prisma } from '@prisma/client';
import { prisma } from '../../../config/prisma.config';
import { ApiError } from '../../../utils/api-error';
import { createPaginatedResult, getPaginationOptions } from '../../../utils/pagination';
import { StoreSettingsService } from '../store-settings/store-settings.service';
import { StoreLicenseService } from '../licenses/license.service';
import { orderNotificationService } from '../orders/order-notification.service';
import {
  StoreDeliveryType,
  StoreInstallationStatus,
  StoreOrderStatus,
  StorePaymentStatus,
} from '../store.types';
import {
  ConfirmPaymentDto,
  ListPaymentsQueryDto,
  RejectPaymentDto,
} from './payment.validation';

export class StorePaymentService {
  static async listPayments(query: ListPaymentsQueryDto) {
    const { page, limit, skip } = getPaginationOptions({
      page: query.page,
      limit: query.limit,
    });

    const where: Prisma.StorePaymentWhereInput = {};
    if (query.status) where.status = query.status;
    if (query.method) where.method = query.method;

    const [items, total] = await Promise.all([
      prisma.storePayment.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          order: {
            select: {
              id: true,
              orderNumber: true,
              customerName: true,
              customerEmail: true,
              orderStatus: true,
            },
          },
          verifiedBy: {
            select: { id: true, name: true, email: true },
          },
        },
      }),
      prisma.storePayment.count({ where }),
    ]);

    return createPaginatedResult(items, total, page, limit);
  }

  static async confirmPayment(
    orderId: string,
    adminId: string,
    dto: ConfirmPaymentDto,
  ) {
    const order = await prisma.storeOrder.findUnique({
      where: { id: orderId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        payments: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    if (order.paymentStatus === StorePaymentStatus.PAID) {
      throw ApiError.conflict('Order payment is already confirmed');
    }

    if (
      order.orderStatus === StoreOrderStatus.CANCELLED ||
      order.orderStatus === StoreOrderStatus.REFUNDED
    ) {
      throw ApiError.badRequest(
        `Cannot confirm payment for an order in ${order.orderStatus} status`,
      );
    }

    const latestPaymentRecord = order.payments[0];
    if (
      latestPaymentRecord &&
      (latestPaymentRecord.amountMinor !== order.totalMinor ||
        latestPaymentRecord.currency !== order.currency)
    ) {
      throw ApiError.badRequest(
        'Payment amount or currency does not match the order total',
      );
    }

    const settings = await StoreSettingsService.getOrCreateSettings();
    const expiresAt = new Date(
      Date.now() + settings.downloadExpiryDays * 24 * 60 * 60 * 1000,
    );

    const result = await prisma.$transaction(async tx => {
      const latestPayment = order.payments[0];
      if (latestPayment) {
        await tx.storePayment.update({
          where: { id: latestPayment.id },
          data: {
            status: StorePaymentStatus.PAID,
            reference: dto.reference ?? latestPayment.reference,
            notes: dto.notes ?? latestPayment.notes,
            verifiedById: adminId,
            verifiedAt: new Date(),
          },
        });
      } else {
        await tx.storePayment.create({
          data: {
            orderId: order.id,
            method: order.paymentMethod,
            amountMinor: order.totalMinor,
            currency: order.currency,
            status: StorePaymentStatus.PAID,
            reference: dto.reference ?? null,
            notes: dto.notes ?? null,
            verifiedById: adminId,
            verifiedAt: new Date(),
          },
        });
      }

      const updatedOrder = await tx.storeOrder.update({
        where: { id: order.id },
        data: {
          paymentStatus: StorePaymentStatus.PAID,
          orderStatus: StoreOrderStatus.PROCESSING,
        },
      });

      // Increment product salesCount and provision delivery entitlements by product/item deliveryType
      const issuedLicenses: Array<{
        licenseId: string;
        productId: string;
        licenseKeyLast4: string;
        rawLicenseKey: string | null;
      }> = [];

      for (const item of order.items) {
        if (!item.productId || !item.product) continue;

        await tx.storeProduct.update({
          where: { id: item.productId },
          data: { salesCount: { increment: item.quantity } },
        });

        const effectiveDelivery =
          (item.selectedDeliveryType as StoreDeliveryType | null) ??
          (item.product.deliveryType as StoreDeliveryType | null) ??
          StoreDeliveryType.INSTANT_DOWNLOAD;

        const digitalFilesArr = Array.isArray(item.product.digitalFiles)
          ? item.product.digitalFiles
          : [];

        // 1. Digital Downloads (for INSTANT_DOWNLOAD or products with uploaded digital files)
        if (
          effectiveDelivery === StoreDeliveryType.INSTANT_DOWNLOAD ||
          digitalFilesArr.length > 0
        ) {
          await tx.storeDownload.upsert({
            where: {
              orderId_productId: {
                orderId: order.id,
                productId: item.productId,
              },
            },
            update: {
              isActive: true,
              files: item.product.digitalFiles as Prisma.InputJsonValue,
              downloadLimit: settings.maxDownloadAttempts,
              expiresAt,
            },
            create: {
              orderId: order.id,
              productId: item.productId,
              customerEmail: order.customerEmail,
              files: item.product.digitalFiles as Prisma.InputJsonValue,
              isActive: true,
              downloadLimit: settings.maxDownloadAttempts,
              downloadCount: 0,
              expiresAt,
            },
          });
        }

        // 2. Software Licensing (idempotent per orderItemId)
        if (
          effectiveDelivery === StoreDeliveryType.LICENSE_ACTIVATION ||
          item.product.licenseType
        ) {
          const issued = await StoreLicenseService.issueLicenseForOrderItemTx(tx, {
            orderId: order.id,
            orderItemId: item.id,
            productId: item.productId,
            customerEmail: order.customerEmail,
            licenseType: item.product.licenseType as never,
            maxActivations: item.product.maxActivations ?? 1,
            licenseDurationDays: item.product.licenseDurationDays ?? null,
          });
          if (!issued.alreadyIssued) {
            issuedLicenses.push({
              licenseId: issued.license.id,
              productId: item.productId,
              licenseKeyLast4: issued.license.licenseKeyLast4,
              rawLicenseKey: issued.rawLicenseKey,
            });
          }
        }

        // 3. Installation Service tracking
        if (
          (effectiveDelivery === StoreDeliveryType.INSTALLATION_SERVICE ||
            item.product.installationRequired) &&
          item.installationStatus === StoreInstallationStatus.NOT_REQUIRED
        ) {
          await tx.storeOrderItem.update({
            where: { id: item.id },
            data: { installationStatus: StoreInstallationStatus.PENDING },
          });
        }
      }

      await tx.storeOrderActivity.create({
        data: {
          orderId: order.id,
          action: 'PAYMENT_CONFIRMED',
          fromStatus: order.orderStatus,
          toStatus: StoreOrderStatus.PROCESSING,
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: {
            reference: dto.reference ?? null,
            notes: dto.notes ?? null,
          },
        },
      });

      await tx.storeAnalyticsEvent.create({
        data: {
          eventType: 'PAYMENT_CONFIRMED',
          orderId: order.id,
          sessionId: `order-${order.id}`,
          currency: order.currency,
        },
      });

      return {
        ...updatedOrder,
        issuedLicensesCount: issuedLicenses.length,
      };
    }, { maxWait: 10000, timeout: 15000 });

    void orderNotificationService.notifyPaymentConfirmed({
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      customerCountry: order.customerCountry,
      currency: order.currency,
      totalMinor: order.totalMinor,
      paymentMethod: order.paymentMethod,
      paymentReference: dto.reference ?? order.payments[0]?.reference ?? null,
    });

    return result;
  }

  static async rejectPayment(
    orderId: string,
    adminId: string,
    dto: RejectPaymentDto,
  ) {
    const order = await prisma.storeOrder.findUnique({
      where: { id: orderId },
      include: {
        payments: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    if (order.paymentStatus === StorePaymentStatus.PAID) {
      throw ApiError.badRequest('Cannot reject an already confirmed payment');
    }

    const updatedOrder = await prisma.$transaction(async tx => {
      const latestPayment = order.payments[0];
      if (latestPayment) {
        await tx.storePayment.update({
          where: { id: latestPayment.id },
          data: {
            status: StorePaymentStatus.FAILED,
            reference: dto.reference ?? latestPayment.reference,
            notes: dto.notes,
            verifiedById: adminId,
            verifiedAt: new Date(),
          },
        });
      }

      const updatedOrder = await tx.storeOrder.update({
        where: { id: order.id },
        data: {
          paymentStatus: StorePaymentStatus.FAILED,
          orderStatus: StoreOrderStatus.CANCELLED,
        },
      });

      await tx.storeOrderActivity.create({
        data: {
          orderId: order.id,
          action: 'PAYMENT_REJECTED',
          fromStatus: order.orderStatus,
          toStatus: StoreOrderStatus.CANCELLED,
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: {
            reference: dto.reference ?? null,
            notes: dto.notes,
          },
        },
      });

      return updatedOrder;
    }, { maxWait: 10000, timeout: 15000 });

    void orderNotificationService.notifyPaymentRejected({
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      customerCountry: order.customerCountry,
      currency: order.currency,
      totalMinor: order.totalMinor,
      paymentMethod: order.paymentMethod,
      paymentReference: dto.reference ?? order.payments[0]?.reference ?? null,
      reason: dto.notes ?? null,
    });

    return updatedOrder;
  }
}
