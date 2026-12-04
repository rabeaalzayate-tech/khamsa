import crypto from 'crypto';
import { Prisma } from '@prisma/client';
import { prisma } from '../../../config/prisma.config';
import { env } from '../../../config/env.config';
import { ApiError } from '../../../utils/api-error';
import { createPaginatedResult, getPaginationOptions } from '../../../utils/pagination';
import { StoreSettingsService } from '../store-settings/store-settings.service';
import {
  StoreCurrency,
  StoreDeliveryType,
  StoreInstallationStatus,
  StoreOrderStatus,
  StorePaymentMethod,
  StorePaymentStatus,
  StoreProductStatus,
} from '../store.types';
import {
  DEFAULT_GUEST_TOKEN_EXPIRY_DAYS,
  generateGuestOrderToken,
  hashGuestOrderToken,
  verifyGuestOrderTokenHash,
} from './guest-order-access.middleware';
import {
  CheckoutDto,
  ListAdminOrdersQueryDto,
  SubmitPaymentProofDto,
  TokenLifecycleDto,
  UpdateInstallationStatusDto,
  UpdateOrderStatusDto,
  ValidateOrderDto,
} from './order.validation';
import { orderNotificationService } from './order-notification.service';

const ALLOWED_ORDER_TRANSITIONS: Record<StoreOrderStatus, StoreOrderStatus[]> = {
  [StoreOrderStatus.PENDING]: [
    StoreOrderStatus.AWAITING_PAYMENT,
    StoreOrderStatus.PAYMENT_UNDER_REVIEW,
    StoreOrderStatus.PROCESSING,
    StoreOrderStatus.CANCELLED,
  ],
  [StoreOrderStatus.AWAITING_PAYMENT]: [
    StoreOrderStatus.PAYMENT_UNDER_REVIEW,
    StoreOrderStatus.PROCESSING,
    StoreOrderStatus.CANCELLED,
  ],
  [StoreOrderStatus.PAYMENT_UNDER_REVIEW]: [
    StoreOrderStatus.PROCESSING,
    StoreOrderStatus.AWAITING_PAYMENT,
    StoreOrderStatus.CANCELLED,
  ],
  [StoreOrderStatus.PROCESSING]: [
    StoreOrderStatus.COMPLETED,
    StoreOrderStatus.CANCELLED,
    StoreOrderStatus.REFUNDED,
  ],
  [StoreOrderStatus.COMPLETED]: [StoreOrderStatus.REFUNDED],
  [StoreOrderStatus.CANCELLED]: [],
  [StoreOrderStatus.REFUNDED]: [],
};

function generateClaimCode(): string {
  return crypto.randomBytes(24).toString('base64url');
}

function hashClaimCode(rawCode: string): string {
  return crypto
    .createHmac('sha256', env.DOWNLOAD_TOKEN_SECRET)
    .update(`claim:${rawCode.trim()}`)
    .digest('hex');
}

function computeTokenStatus(order: {
  tokenRevokedAt?: Date | null;
  tokenExpiresAt?: Date | null;
}): 'ACTIVE' | 'REVOKED' | 'EXPIRED' {
  if (order.tokenRevokedAt) return 'REVOKED';
  if (order.tokenExpiresAt && order.tokenExpiresAt <= new Date()) return 'EXPIRED';
  return 'ACTIVE';
}

export class StoreOrderService {
  private static async resolveValidatedItems(items: ValidateOrderDto['items']) {
    const qtyByProductId = new Map<string, number>();
    const deliveryByProductId = new Map<string, StoreDeliveryType>();
    for (const item of items) {
      qtyByProductId.set(
        item.productId,
        (qtyByProductId.get(item.productId) ?? 0) + item.quantity,
      );
      if ('deliveryType' in item && item.deliveryType) {
        deliveryByProductId.set(item.productId, item.deliveryType);
      }
    }

    const productIds = Array.from(qtyByProductId.keys());
    const products = await prisma.storeProduct.findMany({
      where: { id: { in: productIds } },
    });

    if (products.length !== productIds.length) {
      throw ApiError.badRequest('One or more selected products do not exist');
    }

    let orderCurrency: StoreCurrency | null = null;
    let subtotalMinor = 0;
    let discountMinor = 0;
    let totalMinor = 0;

    const resolvedItems = products.map(product => {
      if (product.status !== StoreProductStatus.PUBLISHED) {
        throw ApiError.badRequest(
          `Product "${product.name}" is currently unavailable for purchase`,
        );
      }

      const quantity = qtyByProductId.get(product.id) ?? 1;
      if (product.maxLicenses !== null && product.salesCount + quantity > product.maxLicenses) {
        throw ApiError.badRequest(
          `Insufficient licenses available for "${product.name}"`,
        );
      }

      const prodCurrency = product.currency as StoreCurrency;
      if (!orderCurrency) {
        orderCurrency = prodCurrency;
      } else if (orderCurrency !== prodCurrency) {
        throw ApiError.badRequest(
          'Cannot mix different currencies (EGP and USD) in the same order',
        );
      }

      const hasActiveSale =
        product.salePriceMinor !== null &&
        product.salePriceMinor < product.originalPriceMinor &&
        (!product.discountEndsAt || product.discountEndsAt > new Date());

      const effectiveUnitPrice = hasActiveSale
        ? product.salePriceMinor!
        : product.originalPriceMinor;

      const unitDiscount = product.originalPriceMinor - effectiveUnitPrice;
      const lineOriginal = product.originalPriceMinor * quantity;
      const lineDiscount = unitDiscount * quantity;
      const lineTotal = effectiveUnitPrice * quantity;

      subtotalMinor += lineOriginal;
      discountMinor += lineDiscount;
      totalMinor += lineTotal;

      const supportedDeliveries = Array.isArray(product.supportedDeliveryTypes)
        ? (product.supportedDeliveryTypes as StoreDeliveryType[])
        : [
            (product.deliveryType as StoreDeliveryType) ??
              StoreDeliveryType.INSTANT_DOWNLOAD,
          ];

      const requestedDelivery = deliveryByProductId.get(product.id);

      const chosenDelivery =
        requestedDelivery ??
        (product.deliveryType as StoreDeliveryType) ??
        StoreDeliveryType.INSTANT_DOWNLOAD;

      if (chosenDelivery === StoreDeliveryType.CUSTOM_QUOTE) {
        throw ApiError.badRequest(
          `Product "${product.name}" requires a custom quote request before ordering`,
        );
      }

      if (
        requestedDelivery &&
        !supportedDeliveries.includes(requestedDelivery) &&
        product.deliveryType !== requestedDelivery
      ) {
        throw ApiError.badRequest(
          `Delivery type ${requestedDelivery} is not supported for "${product.name}"`,
        );
      }

      const initialInstallationStatus =
        chosenDelivery === StoreDeliveryType.INSTALLATION_SERVICE ||
        product.installationRequired
          ? StoreInstallationStatus.PENDING
          : StoreInstallationStatus.NOT_REQUIRED;

      return {
        productId: product.id,
        productName: product.name,
        productSlug: product.slug,
        productType: product.productType,
        thumbnail: product.thumbnail,
        quantity,
        unitPriceMinor: effectiveUnitPrice,
        discountMinor: lineDiscount,
        totalMinor: lineTotal,
        currency: prodCurrency,
        selectedDeliveryType: chosenDelivery,
        installationStatus: initialInstallationStatus,
        snapshot: {
          version: product.version,
          originalPriceMinor: product.originalPriceMinor,
          salePriceMinor: product.salePriceMinor,
          technologies: product.technologies,
          deliveryType: chosenDelivery,
        },
      };
    });

    return {
      currency: orderCurrency ?? StoreCurrency.EGP,
      subtotalMinor,
      discountMinor,
      totalMinor,
      items: resolvedItems,
    };
  }

  static async validateOrder(dto: ValidateOrderDto) {
    return this.resolveValidatedItems(dto.items);
  }

  private static async generateOrderNumber(
    tx: Prisma.TransactionClient,
    prefix: string,
  ): Promise<string> {
    const year = new Date().getFullYear();
    const prefixPattern = `${prefix}-${year}-`;

    const lastOrder = await tx.storeOrder.findFirst({
      where: { orderNumber: { startsWith: prefixPattern } },
      orderBy: { createdAt: 'desc' },
      select: { orderNumber: true },
    });

    let nextSeq = 1;
    if (lastOrder) {
      const parts = lastOrder.orderNumber.split('-');
      const lastSeq = Number.parseInt(parts[parts.length - 1] ?? '0', 10);
      if (!Number.isNaN(lastSeq)) {
        nextSeq = lastSeq + 1;
      }
    }

    return `${prefixPattern}${String(nextSeq).padStart(6, '0')}`;
  }

  static async createCheckoutOrder(dto: CheckoutDto, userId?: string) {
    const settings = await StoreSettingsService.getOrCreateSettings();
    if (!settings.isStoreAvailable) {
      throw ApiError.badRequest('The store is currently paused for maintenance');
    }

    if (dto.idempotencyKey) {
      const existingOrder = await prisma.storeOrder.findUnique({
        where: { idempotencyKey: dto.idempotencyKey },
        include: { items: true },
      });
      if (existingOrder) {
        const { accessTokenHash: _h, ...safeExisting } = existingOrder;
        return {
          order: safeExisting,
          // Never re-emit a raw token on replay
          whatsappNumber: settings.whatsappNumber,
          isDuplicateReplay: true,
        };
      }
    }

    const validated = await this.resolveValidatedItems(dto.items);
    const rawAccessToken = generateGuestOrderToken();
    const accessTokenHash = hashGuestOrderToken(rawAccessToken);
    const now = new Date();
    const tokenExpiresAt = new Date(
      now.getTime() + DEFAULT_GUEST_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000,
    );

    const createdOrder = await prisma.$transaction(async tx => {
      const orderNumber = await this.generateOrderNumber(
        tx,
        settings.orderNumberPrefix || 'FC',
      );

      const order = await tx.storeOrder.create({
        data: {
          orderNumber,
          idempotencyKey: dto.idempotencyKey || null,
          userId: userId || null,
          customerName: dto.customerName,
          customerEmail: dto.customerEmail.toLowerCase(),
          customerPhone: dto.customerPhone,
          customerCountry: dto.customerCountry,
          notes: dto.notes || null,
          currency: validated.currency,
          subtotalMinor: validated.subtotalMinor,
          discountMinor: validated.discountMinor,
          totalMinor: validated.totalMinor,
          paymentMethod: dto.paymentMethod ?? StorePaymentMethod.WHATSAPP,
          paymentStatus: StorePaymentStatus.PENDING,
          orderStatus: StoreOrderStatus.AWAITING_PAYMENT,
          accessTokenHash,
          tokenCreatedAt: now,
          tokenExpiresAt,
          items: {
            create: validated.items.map(item => ({
              productId: item.productId,
              productName: item.productName,
              productSlug: item.productSlug,
              productType: item.productType,
              thumbnail: item.thumbnail,
              quantity: item.quantity,
              unitPriceMinor: item.unitPriceMinor,
              discountMinor: item.discountMinor,
              totalMinor: item.totalMinor,
              currency: item.currency,
              selectedDeliveryType: item.selectedDeliveryType,
              installationStatus: item.installationStatus,
              snapshot: item.snapshot as Prisma.InputJsonValue,
            })),
          },
          payments: {
            create: {
              method: dto.paymentMethod ?? StorePaymentMethod.WHATSAPP,
              amountMinor: validated.totalMinor,
              currency: validated.currency,
              status: StorePaymentStatus.PENDING,
            },
          },
          activities: {
            create: [
              {
                action: 'ORDER_CREATED',
                toStatus: StoreOrderStatus.AWAITING_PAYMENT,
                actorType: 'CUSTOMER',
                metadata: {
                  paymentMethod: dto.paymentMethod ?? StorePaymentMethod.WHATSAPP,
                  totalMinor: validated.totalMinor,
                  currency: validated.currency,
                },
              },
              {
                action: 'GUEST_TOKEN_ISSUED',
                actorType: 'SYSTEM',
              },
            ],
          },
        },
        include: {
          items: true,
          payments: true,
        },
      });

      await tx.storeAnalyticsEvent.create({
        data: {
          eventType: 'ORDER_CREATED',
          orderId: order.id,
          sessionId: dto.analyticsSessionId || `order-${order.id}`,
          currency: validated.currency,
        },
      });

      return order;
    }, { maxWait: 10000, timeout: 15000 });

    const { accessTokenHash: _hidden, ...safeOrder } = createdOrder;

    void orderNotificationService.notifyOrderCreated({
      orderNumber: createdOrder.orderNumber,
      customerName: createdOrder.customerName,
      customerEmail: createdOrder.customerEmail,
      customerPhone: createdOrder.customerPhone,
      customerCountry: createdOrder.customerCountry,
      currency: createdOrder.currency,
      totalMinor: createdOrder.totalMinor,
      paymentMethod: createdOrder.paymentMethod,
      items: createdOrder.items.map(i => ({
        productName: i.productName,
        quantity: i.quantity,
        totalMinor: i.totalMinor,
      })),
      createdAt: createdOrder.createdAt,
    });

    return {
      order: safeOrder,
      rawAccessToken,
      tokenExpiresAt,
      whatsappNumber: settings.whatsappNumber,
      isDuplicateReplay: false,
    };
  }

  static async listOrdersByGuestCookies(
    entries: Array<{ orderNumber: string; rawToken: string }>,
    authenticatedUserId?: string,
  ) {
    if (entries.length === 0 && !authenticatedUserId) {
      return { orders: [], invalidOrderNumbers: [] as string[] };
    }

    const orderNumbers = entries.map(e => e.orderNumber);
    const whereClauses: Prisma.StoreOrderWhereInput[] = [];
    if (orderNumbers.length > 0) {
      whereClauses.push({ orderNumber: { in: orderNumbers } });
    }
    if (authenticatedUserId) {
      whereClauses.push({ userId: authenticatedUserId });
    }

    const dbOrders = await prisma.storeOrder.findMany({
      where: whereClauses.length === 1 ? whereClauses[0] : { OR: whereClauses },
      orderBy: { createdAt: 'desc' },
      include: {
        items: true,
        payments: {
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            method: true,
            status: true,
            reference: true,
            notes: true,
            verifiedAt: true,
            createdAt: true,
          },
        },
        downloads: {
          select: {
            id: true,
            productId: true,
            isActive: true,
            downloadCount: true,
            downloadLimit: true,
            expiresAt: true,
          },
        },
      },
    });

    const entryMap = new Map(entries.map(e => [e.orderNumber, e.rawToken]));
    const orderMap = new Map(dbOrders.map(o => [o.orderNumber, o]));
    const seenIds = new Set<string>();
    const validOrders: Array<
      Omit<(typeof dbOrders)[number], 'accessTokenHash' | 'internalNotes'>
    > = [];
    const invalidOrderNumbers: string[] = [];

    for (const order of dbOrders) {
      const ownedByUser = Boolean(
        authenticatedUserId && order.userId && order.userId === authenticatedUserId,
      );
      const cookieToken = entryMap.get(order.orderNumber);
      const validCookie = Boolean(
        cookieToken &&
          !order.tokenRevokedAt &&
          (!order.tokenExpiresAt || order.tokenExpiresAt > new Date()) &&
          verifyGuestOrderTokenHash(cookieToken, order.accessTokenHash),
      );

      if (ownedByUser || validCookie) {
        if (!seenIds.has(order.id)) {
          seenIds.add(order.id);
          const { accessTokenHash: _h, internalNotes: _n, ...safeOrder } = order;
          validOrders.push(safeOrder);
        }
      }
    }

    for (const entry of entries) {
      const order = orderMap.get(entry.orderNumber);
      if (
        !order ||
        order.tokenRevokedAt ||
        (order.tokenExpiresAt && order.tokenExpiresAt <= new Date()) ||
        !verifyGuestOrderTokenHash(entry.rawToken, order.accessTokenHash)
      ) {
        invalidOrderNumbers.push(entry.orderNumber);
      }
    }

    return { orders: validOrders, invalidOrderNumbers };
  }

  static async getAuthorizedCustomerOrder(orderId: string) {
    const order = await prisma.storeOrder.findUnique({
      where: { id: orderId },
      include: {
        items: true,
        payments: {
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            method: true,
            status: true,
            reference: true,
            notes: true,
            verifiedAt: true,
            createdAt: true,
          },
        },
        activities: {
          orderBy: { createdAt: 'asc' },
          select: {
            id: true,
            action: true,
            fromStatus: true,
            toStatus: true,
            createdAt: true,
          },
        },
        downloads: {
          select: {
            id: true,
            productId: true,
            isActive: true,
            downloadCount: true,
            downloadLimit: true,
            expiresAt: true,
          },
        },
      },
    });

    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    const { accessTokenHash: _h, internalNotes: _n, ...safeOrder } = order;
    return safeOrder;
  }

  static async submitPaymentProof(orderId: string, dto: SubmitPaymentProofDto) {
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
      throw ApiError.conflict('Order payment is already confirmed');
    }

    if (
      order.orderStatus === StoreOrderStatus.CANCELLED ||
      order.orderStatus === StoreOrderStatus.REFUNDED
    ) {
      throw ApiError.badRequest(
        `Cannot submit payment proof for an order in ${order.orderStatus} status`,
      );
    }

    const resolvedMethod =
      dto.paymentMethod ?? (order.paymentMethod as StorePaymentMethod);

    await prisma.$transaction(async tx => {
      const latestPayment = order.payments[0];
      if (latestPayment) {
        await tx.storePayment.update({
          where: { id: latestPayment.id },
          data: {
            method: resolvedMethod,
            status: StorePaymentStatus.UNDER_REVIEW,
            reference: dto.reference,
            notes: dto.notes ?? latestPayment.notes ?? null,
          },
        });
      } else {
        await tx.storePayment.create({
          data: {
            orderId: order.id,
            method: resolvedMethod,
            amountMinor: order.totalMinor,
            currency: order.currency,
            status: StorePaymentStatus.UNDER_REVIEW,
            reference: dto.reference,
            notes: dto.notes ?? null,
          },
        });
      }

      await tx.storeOrder.update({
        where: { id: order.id },
        data: {
          paymentMethod: resolvedMethod,
          paymentStatus: StorePaymentStatus.UNDER_REVIEW,
          orderStatus: StoreOrderStatus.PAYMENT_UNDER_REVIEW,
        },
      });

      await tx.storeOrderActivity.create({
        data: {
          orderId: order.id,
          action: 'PAYMENT_PROOF_SUBMITTED',
          fromStatus: order.orderStatus,
          toStatus: StoreOrderStatus.PAYMENT_UNDER_REVIEW,
          actorType: 'CUSTOMER',
          metadata: {
            paymentMethod: resolvedMethod,
            reference: dto.reference,
          },
        },
      });
    }, { maxWait: 10000, timeout: 15000 });

    void orderNotificationService.notifyPaymentProofSubmitted({
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      customerCountry: order.customerCountry,
      currency: order.currency,
      totalMinor: order.totalMinor,
      paymentMethod: resolvedMethod,
      paymentReference: dto.reference,
    });

    return this.getAuthorizedCustomerOrder(orderId);
  }

  static async listAdminOrders(query: ListAdminOrdersQueryDto) {
    const { page, limit, skip } = getPaginationOptions({
      page: query.page,
      limit: query.limit,
    });

    const where: Prisma.StoreOrderWhereInput = {};
    if (query.currency) where.currency = query.currency;
    if (query.orderStatus) where.orderStatus = query.orderStatus;
    if (query.paymentStatus) where.paymentStatus = query.paymentStatus;
    if (query.paymentMethod) where.paymentMethod = query.paymentMethod;

    if (query.dateFrom || query.dateTo) {
      where.createdAt = {
        ...(query.dateFrom ? { gte: new Date(query.dateFrom) } : {}),
        ...(query.dateTo ? { lte: new Date(query.dateTo) } : {}),
      };
    }

    if (query.search) {
      where.OR = [
        { orderNumber: { contains: query.search } },
        { customerName: { contains: query.search } },
        { customerEmail: { contains: query.search } },
        { customerPhone: { contains: query.search } },
      ];
    }

    const [items, total] = await Promise.all([
      prisma.storeOrder.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          orderNumber: true,
          customerName: true,
          customerEmail: true,
          customerPhone: true,
          customerCountry: true,
          currency: true,
          subtotalMinor: true,
          discountMinor: true,
          totalMinor: true,
          paymentMethod: true,
          paymentStatus: true,
          orderStatus: true,
          createdAt: true,
          updatedAt: true,
          payments: {
            orderBy: { createdAt: 'desc' },
            take: 1,
            select: {
              id: true,
              method: true,
              status: true,
              reference: true,
              notes: true,
              createdAt: true,
            },
          },
          _count: { select: { items: true } },
        },
      }),
      prisma.storeOrder.count({ where }),
    ]);

    return createPaginatedResult(items, total, page, limit);
  }

  static async getAdminOrderNotifications(limit = 25) {
    const safeLimit = Math.min(Math.max(limit, 1), 50);

    const [newOrdersCount, awaitingPaymentReviewCount, activities] =
      await Promise.all([
        prisma.storeOrder.count({
          where: {
            paymentStatus: StorePaymentStatus.PENDING,
            orderStatus: {
              notIn: [StoreOrderStatus.CANCELLED, StoreOrderStatus.REFUNDED],
            },
          },
        }),
        prisma.storeOrder.count({
          where: {
            OR: [
              { paymentStatus: StorePaymentStatus.UNDER_REVIEW },
              { orderStatus: StoreOrderStatus.PAYMENT_UNDER_REVIEW },
            ],
            orderStatus: {
              notIn: [StoreOrderStatus.CANCELLED, StoreOrderStatus.REFUNDED],
            },
          },
        }),
        prisma.storeOrderActivity.findMany({
          where: {
            action: {
              in: [
                'ORDER_CREATED',
                'PAYMENT_PROOF_SUBMITTED',
                'PAYMENT_CONFIRMED',
                'PAYMENT_REJECTED',
              ],
            },
          },
          orderBy: { createdAt: 'desc' },
          take: safeLimit,
          include: {
            order: {
              select: {
                id: true,
                orderNumber: true,
                customerName: true,
                customerPhone: true,
                currency: true,
                totalMinor: true,
                paymentStatus: true,
                orderStatus: true,
                payments: {
                  orderBy: { createdAt: 'desc' },
                  take: 1,
                  select: { reference: true },
                },
              },
            },
          },
        }),
      ]);

    const items = activities.map(act => {
      const ord = act.order;
      const isPendingAction =
        (act.action === 'ORDER_CREATED' &&
          ord.paymentStatus === StorePaymentStatus.PENDING &&
          ord.orderStatus !== StoreOrderStatus.CANCELLED &&
          ord.orderStatus !== StoreOrderStatus.REFUNDED) ||
        (act.action === 'PAYMENT_PROOF_SUBMITTED' &&
          (ord.paymentStatus === StorePaymentStatus.UNDER_REVIEW ||
            ord.orderStatus === StoreOrderStatus.PAYMENT_UNDER_REVIEW));

      let title = 'تحديث على طلب';
      if (act.action === 'ORDER_CREATED') {
        title = `طلب جديد #${ord.orderNumber}`;
      } else if (act.action === 'PAYMENT_PROOF_SUBMITTED') {
        title = `إثبات دفع بانتظار المراجعة #${ord.orderNumber}`;
      } else if (act.action === 'PAYMENT_CONFIRMED') {
        title = `تم تأكيد الدفع #${ord.orderNumber}`;
      } else if (act.action === 'PAYMENT_REJECTED') {
        title = `تم رفض الدفع #${ord.orderNumber}`;
      }

      return {
        id: act.id,
        action: act.action,
        title,
        orderId: ord.id,
        orderNumber: ord.orderNumber,
        customerName: ord.customerName,
        customerPhone: ord.customerPhone,
        currency: ord.currency,
        totalMinor: ord.totalMinor,
        paymentStatus: ord.paymentStatus,
        orderStatus: ord.orderStatus,
        paymentReference: ord.payments[0]?.reference ?? null,
        isActionRequired: isPendingAction,
        createdAt: act.createdAt,
      };
    });

    return {
      summary: {
        unreadCount: newOrdersCount + awaitingPaymentReviewCount,
        newOrdersCount,
        awaitingPaymentReviewCount,
      },
      items,
    };
  }

  static async getAdminOrderById(id: string) {
    const order = await prisma.storeOrder.findUnique({
      where: { id },
      include: {
        items: true,
        payments: {
          include: {
            verifiedBy: { select: { id: true, name: true, email: true } },
          },
          orderBy: { createdAt: 'desc' },
        },
        downloads: true,
        activities: {
          include: {
            actor: { select: { id: true, name: true, email: true } },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    const { accessTokenHash: _h, ...safeOrder } = order;
    return {
      ...safeOrder,
      tokenMeta: {
        status: computeTokenStatus(order),
        tokenCreatedAt: order.tokenCreatedAt,
        tokenExpiresAt: order.tokenExpiresAt,
        tokenRevokedAt: order.tokenRevokedAt,
        tokenLastUsedAt: order.tokenLastUsedAt,
      },
    };
  }

  static async reissueGuestToken(
    id: string,
    adminId: string,
    dto: TokenLifecycleDto,
  ) {
    const order = await prisma.storeOrder.findUnique({
      where: { id },
      select: { id: true, orderNumber: true },
    });
    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    const newRawToken = generateGuestOrderToken();
    const newHash = hashGuestOrderToken(newRawToken);
    const claimCode = generateClaimCode();
    const claimCodeHash = hashClaimCode(claimCode);
    const now = new Date();
    const expiryDays = dto.expiryDays ?? DEFAULT_GUEST_TOKEN_EXPIRY_DAYS;
    const claimExpiryMinutes =
      dto.claimExpiryMinutes ?? env.STORE_CLAIM_CODE_TTL_MINUTES;
    const newExpiresAt = new Date(now.getTime() + expiryDays * 24 * 60 * 60 * 1000);
    const claimExpiresAt = new Date(now.getTime() + claimExpiryMinutes * 60 * 1000);

    await prisma.$transaction(async tx => {
      await tx.storeOrder.update({
        where: { id },
        data: {
          accessTokenHash: newHash,
          tokenCreatedAt: now,
          tokenExpiresAt: newExpiresAt,
          tokenRevokedAt: null,
          claimCodeHash,
          claimCodeExpiresAt: claimExpiresAt,
          claimCodeUsedAt: null,
        },
      });

      await tx.storeOrderActivity.create({
        data: {
          orderId: id,
          action: 'GUEST_TOKEN_REISSUED',
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: {
            reason: dto.reason ?? null,
            expiryDays,
            claimExpiryMinutes,
          },
        },
      });
    });

    // Never return rawAccessToken to Admin APIs
    return {
      orderNumber: order.orderNumber,
      claimCode,
      claimExpiresAt,
      tokenExpiresAt: newExpiresAt,
    };
  }

  static async claimGuestToken(claimCode: string) {
    const claimHash = hashClaimCode(claimCode);
    const freshToken = generateGuestOrderToken();
    const freshHash = hashGuestOrderToken(freshToken);
    const now = new Date();
    const tokenExpiresAt = new Date(
      now.getTime() + DEFAULT_GUEST_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000,
    );

    const claimed = await prisma.$transaction(async tx => {
      const candidate = await tx.storeOrder.findFirst({
        where: { claimCodeHash: claimHash },
        select: { id: true, orderNumber: true },
      });

      if (!candidate) {
        return null;
      }

      // Atomic single-use consumption: only one concurrent request can match count === 1
      const updated = await tx.storeOrder.updateMany({
        where: {
          id: candidate.id,
          claimCodeHash: claimHash,
          claimCodeUsedAt: null,
          claimCodeExpiresAt: { gt: now },
        },
        data: {
          claimCodeHash: null,
          claimCodeUsedAt: now,
          accessTokenHash: freshHash,
          tokenCreatedAt: now,
          tokenExpiresAt,
          tokenRevokedAt: null,
        },
      });

      if (updated.count !== 1) {
        return null;
      }

      await tx.storeOrderActivity.create({
        data: {
          orderId: candidate.id,
          action: 'GUEST_TOKEN_CLAIMED',
          actorType: 'CUSTOMER',
        },
      });

      return {
        orderNumber: candidate.orderNumber,
        tokenExpiresAt,
      };
    });

    if (!claimed) {
      throw ApiError.forbidden('Invalid or expired claim code');
    }

    return {
      orderNumber: claimed.orderNumber,
      rawAccessToken: freshToken,
      tokenExpiresAt: claimed.tokenExpiresAt,
    };
  }

  static async revokeGuestToken(
    id: string,
    adminId: string,
    dto: TokenLifecycleDto,
  ) {
    const order = await prisma.storeOrder.findUnique({
      where: { id },
      select: { id: true, orderNumber: true },
    });
    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    const now = new Date();

    await prisma.$transaction(async tx => {
      await tx.storeOrder.update({
        where: { id },
        data: {
          tokenRevokedAt: now,
          claimCodeHash: null,
        },
      });

      await tx.storeOrderActivity.create({
        data: {
          orderId: id,
          action: 'GUEST_TOKEN_REVOKED',
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: {
            reason: dto.reason ?? null,
          },
        },
      });
    });

    return {
      orderNumber: order.orderNumber,
      revokedAt: now,
    };
  }

  static async updateOrderStatus(
    id: string,
    adminId: string,
    dto: UpdateOrderStatusDto,
  ) {
    const order = await prisma.storeOrder.findUnique({ where: { id } });
    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    const currentStatus = order.orderStatus as StoreOrderStatus;
    const allowedNext = ALLOWED_ORDER_TRANSITIONS[currentStatus] ?? [];

    if (!allowedNext.includes(dto.orderStatus)) {
      throw ApiError.badRequest(
        `Invalid status transition from ${currentStatus} to ${dto.orderStatus}`,
      );
    }

    if (
      (dto.orderStatus === StoreOrderStatus.PROCESSING ||
        dto.orderStatus === StoreOrderStatus.COMPLETED) &&
      order.paymentStatus !== StorePaymentStatus.PAID
    ) {
      throw ApiError.badRequest(
        'Cannot mark order as PROCESSING or COMPLETED before payment is confirmed',
      );
    }

    return prisma.$transaction(async tx => {
      const updated = await tx.storeOrder.update({
        where: { id },
        data: { orderStatus: dto.orderStatus },
      });

      await tx.storeOrderActivity.create({
        data: {
          orderId: id,
          action: `ORDER_${dto.orderStatus}`,
          fromStatus: currentStatus,
          toStatus: dto.orderStatus,
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: dto.notes ? { notes: dto.notes } : Prisma.JsonNull,
        },
      });

      return updated;
    });
  }

  static async updateInternalNotes(
    id: string,
    adminId: string,
    internalNotes: string,
  ) {
    const order = await prisma.storeOrder.findUnique({ where: { id } });
    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    return prisma.$transaction(async tx => {
      const updated = await tx.storeOrder.update({
        where: { id },
        data: { internalNotes },
      });

      await tx.storeOrderActivity.create({
        data: {
          orderId: id,
          action: 'INTERNAL_NOTES_UPDATED',
          actorId: adminId,
          actorType: 'ADMIN',
        },
      });

      return updated;
    });
  }

  static async updateInstallationStatus(
    orderId: string,
    itemId: string,
    adminId: string,
    dto: UpdateInstallationStatusDto,
  ) {
    const order = await prisma.storeOrder.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    const item = order.items.find(i => i.id === itemId);
    if (!item) {
      throw ApiError.notFound('Order item not found');
    }

    return prisma.$transaction(async tx => {
      const updatedItem = await tx.storeOrderItem.update({
        where: { id: itemId },
        data: {
          installationStatus: dto.installationStatus,
          ...(dto.installationNotes !== undefined
            ? { installationNotes: dto.installationNotes }
            : {}),
        },
      });

      await tx.storeOrderActivity.create({
        data: {
          orderId,
          action: 'INSTALLATION_STATUS_UPDATED',
          fromStatus: item.installationStatus,
          toStatus: dto.installationStatus,
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: {
            orderItemId: itemId,
            productName: item.productName,
            notes: dto.installationNotes ?? null,
          },
        },
      });

      return updatedItem;
    });
  }
}
