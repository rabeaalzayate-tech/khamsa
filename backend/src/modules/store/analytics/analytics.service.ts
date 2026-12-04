import { prisma } from '../../../config/prisma.config';
import { ApiError } from '../../../utils/api-error';
import {
  StoreCurrency,
  StoreOrderStatus,
  StorePaymentMethod,
  StorePaymentStatus,
  StoreProductStatus,
} from '../store.types';
import {
  AnalyticsQueryDto,
  ExportCsvQueryDto,
  TrackFunnelEventDto,
} from './analytics.validation';

function getIsoWeekKey(date: Date): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function resolveDateRange(query: AnalyticsQueryDto): {
  from: Date | null;
  to: Date;
  prevFrom: Date | null;
  prevTo: Date | null;
} {
  const now = new Date();
  let to = query.dateTo ? new Date(query.dateTo) : now;
  let from: Date | null = null;

  switch (query.period) {
    case 'today': {
      from = new Date(now);
      from.setHours(0, 0, 0, 0);
      break;
    }
    case '7d':
      from = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case '30d':
      from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    case '90d':
      from = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      break;
    case 'this_month':
      from = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    case 'prev_month':
      from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      to = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);
      break;
    case 'year':
      from = new Date(now.getFullYear(), 0, 1);
      break;
    case 'custom':
      from = query.dateFrom ? new Date(query.dateFrom) : null;
      if (query.dateTo) {
        to = new Date(query.dateTo);
        to.setHours(23, 59, 59, 999);
      }
      break;
    case 'all':
    default:
      from = null;
      break;
  }

  if (from && Number.isNaN(from.getTime())) {
    throw ApiError.badRequest('Invalid dateFrom parameter');
  }
  if (Number.isNaN(to.getTime())) {
    throw ApiError.badRequest('Invalid dateTo parameter');
  }
  if (from && from > to) {
    throw ApiError.badRequest('dateFrom cannot be later than dateTo');
  }

  let prevFrom: Date | null = null;
  let prevTo: Date | null = null;
  if (from) {
    const spanMs = Math.max(1, to.getTime() - from.getTime());
    prevTo = new Date(from.getTime() - 1);
    prevFrom = new Date(prevTo.getTime() - spanMs);
  }

  return { from, to, prevFrom, prevTo };
}

export function sanitizeCsvCell(val: unknown): string {
  const raw = String(val ?? '');
  // Neutralize CSV formula injection (=, +, -, @, tab, CR)
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export class StoreAnalyticsService {
  static async trackFunnelEvent(dto: TrackFunnelEventDto) {
    if (dto.productId) {
      const product = await prisma.storeProduct.findUnique({
        where: { id: dto.productId },
        select: { id: true, status: true },
      });
      if (!product || product.status !== StoreProductStatus.PUBLISHED) {
        throw ApiError.badRequest('Product not found or not published');
      }
    }

    // Deduplicate identical event for the same session & product within 5 minutes
    const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000);
    const existing = await prisma.storeAnalyticsEvent.findFirst({
      where: {
        sessionId: dto.sessionId,
        eventType: dto.eventType,
        productId: dto.productId ?? null,
        createdAt: { gte: fiveMinAgo },
      },
      select: { id: true },
    });

    if (existing) {
      return { recorded: false, deduplicated: true, id: existing.id };
    }

    const created = await prisma.storeAnalyticsEvent.create({
      data: {
        eventType: dto.eventType,
        productId: dto.productId ?? null,
        sessionId: dto.sessionId,
        currency: dto.currency ?? null,
      },
      select: { id: true, eventType: true, createdAt: true },
    });

    return { recorded: true, deduplicated: false, event: created };
  }

  static async getDashboardAndAnalytics(query: AnalyticsQueryDto) {
    const { from, to, prevFrom, prevTo } = resolveDateRange(query);

    const dateFilter = from ? { gte: from, lte: to } : { lte: to };
    const currencyFilter =
      query.currency && query.currency !== 'ALL'
        ? (query.currency as StoreCurrency)
        : undefined;

    const orderWhere = {
      createdAt: dateFilter,
      ...(currencyFilter ? { currency: currencyFilter } : {}),
    };

    const [
      orders,
      prevPaidOrders,
      allProducts,
      categories,
      events,
      entitlements,
      downloadActivities,
    ] = await Promise.all([
      prisma.storeOrder.findMany({
        where: orderWhere,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          orderNumber: true,
          customerName: true,
          customerEmail: true,
          currency: true,
          totalMinor: true,
          paymentMethod: true,
          paymentStatus: true,
          orderStatus: true,
          createdAt: true,
          items: {
            select: {
              productId: true,
              productName: true,
              productSlug: true,
              quantity: true,
              totalMinor: true,
              currency: true,
            },
          },
        },
      }),
      prevFrom && prevTo
        ? prisma.storeOrder.findMany({
            where: {
              createdAt: { gte: prevFrom, lte: prevTo },
              paymentStatus: StorePaymentStatus.PAID,
              ...(currencyFilter ? { currency: currencyFilter } : {}),
            },
            select: { currency: true, totalMinor: true },
          })
        : Promise.resolve([]),
      prisma.storeProduct.findMany({
        select: {
          id: true,
          name: true,
          slug: true,
          categoryId: true,
          currency: true,
          originalPriceMinor: true,
          salePriceMinor: true,
          status: true,
          salesCount: true,
        },
      }),
      prisma.storeCategory.findMany({ select: { id: true, name: true, slug: true } }),
      prisma.storeAnalyticsEvent.findMany({
        where: { createdAt: dateFilter },
        select: {
          eventType: true,
          productId: true,
          sessionId: true,
          orderId: true,
          createdAt: true,
        },
      }),
      prisma.storeDownload.findMany({
        select: {
          id: true,
          productId: true,
          isActive: true,
          downloadLimit: true,
          downloadCount: true,
          expiresAt: true,
          product: { select: { name: true } },
        },
      }),
      prisma.storeOrderActivity.findMany({
        where: {
          action: 'DOWNLOAD_GENERATED',
          createdAt: dateFilter,
        },
        select: { id: true, metadata: true },
      }),
    ]);

    const categoryMap = new Map(categories.map(c => [c.id, c]));
    const productMetaMap = new Map(allProducts.map(p => [p.id, p]));

    const paidOrders = orders.filter(
      o =>
        o.paymentStatus === StorePaymentStatus.PAID &&
        o.orderStatus !== StoreOrderStatus.CANCELLED &&
        o.orderStatus !== StoreOrderStatus.REFUNDED,
    );
    const pendingOrders = orders.filter(
      o =>
        o.paymentStatus === StorePaymentStatus.PENDING ||
        o.paymentStatus === StorePaymentStatus.UNDER_REVIEW,
    );
    const rejectedOrders = orders.filter(
      o => o.paymentStatus === StorePaymentStatus.FAILED,
    );
    const refundedOrders = orders.filter(
      o =>
        o.paymentStatus === StorePaymentStatus.REFUNDED ||
        o.orderStatus === StoreOrderStatus.REFUNDED,
    );

    const revenueByCurrency = {
      EGP: {
        totalMinor: 0,
        paidOrdersCount: 0,
        averageOrderValueMinor: 0,
        previousTotalMinor: 0,
        growthPercent: null as number | null,
      },
      USD: {
        totalMinor: 0,
        paidOrdersCount: 0,
        averageOrderValueMinor: 0,
        previousTotalMinor: 0,
        growthPercent: null as number | null,
      },
    };

    for (const prev of prevPaidOrders) {
      const c = prev.currency as StoreCurrency;
      if (c === StoreCurrency.EGP || c === StoreCurrency.USD) {
        revenueByCurrency[c].previousTotalMinor += prev.totalMinor;
      }
    }

    const dailyMap = new Map<
      string,
      { date: string; egpMinor: number; usdMinor: number; paidOrders: number; totalOrders: number }
    >();
    const weeklyMap = new Map<
      string,
      { week: string; egpMinor: number; usdMinor: number; paidOrders: number }
    >();
    const monthlyMap = new Map<
      string,
      { month: string; egpMinor: number; usdMinor: number; paidOrders: number }
    >();

    for (const order of orders) {
      const dayKey = new Date(order.createdAt).toISOString().slice(0, 10);
      const dayEntry = dailyMap.get(dayKey) ?? {
        date: dayKey,
        egpMinor: 0,
        usdMinor: 0,
        paidOrders: 0,
        totalOrders: 0,
      };
      dayEntry.totalOrders += 1;
      dailyMap.set(dayKey, dayEntry);
    }

    const productPerfMap = new Map<
      string,
      {
        productId: string;
        productName: string;
        productSlug: string;
        categoryName: string;
        currency: StoreCurrency;
        unitsSold: number;
        ordersCount: number;
        egpMinor: number;
        usdMinor: number;
        views: number;
        lastPurchaseAt: Date | null;
      }
    >();

    for (const p of allProducts) {
      const cat = categoryMap.get(p.categoryId);
      productPerfMap.set(p.id, {
        productId: p.id,
        productName: p.name,
        productSlug: p.slug,
        categoryName: cat?.name ?? 'غير مصنف',
        currency: p.currency as StoreCurrency,
        unitsSold: 0,
        ordersCount: 0,
        egpMinor: 0,
        usdMinor: 0,
        views: 0,
        lastPurchaseAt: null,
      });
    }

    const categoryPerfMap = new Map<
      string,
      {
        categoryId: string;
        categoryName: string;
        unitsSold: number;
        egpMinor: number;
        usdMinor: number;
      }
    >();

    let totalProductsSold = 0;

    for (const order of paidOrders) {
      const curr = order.currency as StoreCurrency;
      if (curr === StoreCurrency.EGP || curr === StoreCurrency.USD) {
        revenueByCurrency[curr].totalMinor += order.totalMinor;
        revenueByCurrency[curr].paidOrdersCount += 1;
      }

      const d = new Date(order.createdAt);
      const dayKey = d.toISOString().slice(0, 10);
      const weekKey = getIsoWeekKey(d);
      const monthKey = dayKey.slice(0, 7);

      const dayEntry = dailyMap.get(dayKey)!;
      if (curr === StoreCurrency.EGP) dayEntry.egpMinor += order.totalMinor;
      if (curr === StoreCurrency.USD) dayEntry.usdMinor += order.totalMinor;
      dayEntry.paidOrders += 1;

      const weekEntry = weeklyMap.get(weekKey) ?? {
        week: weekKey,
        egpMinor: 0,
        usdMinor: 0,
        paidOrders: 0,
      };
      if (curr === StoreCurrency.EGP) weekEntry.egpMinor += order.totalMinor;
      if (curr === StoreCurrency.USD) weekEntry.usdMinor += order.totalMinor;
      weekEntry.paidOrders += 1;
      weeklyMap.set(weekKey, weekEntry);

      const monthEntry = monthlyMap.get(monthKey) ?? {
        month: monthKey,
        egpMinor: 0,
        usdMinor: 0,
        paidOrders: 0,
      };
      if (curr === StoreCurrency.EGP) monthEntry.egpMinor += order.totalMinor;
      if (curr === StoreCurrency.USD) monthEntry.usdMinor += order.totalMinor;
      monthEntry.paidOrders += 1;
      monthlyMap.set(monthKey, monthEntry);

      for (const item of order.items) {
        totalProductsSold += item.quantity;
        const prodKey = item.productId ?? item.productSlug;
        const meta = item.productId ? productMetaMap.get(item.productId) : undefined;
        const cat = meta ? categoryMap.get(meta.categoryId) : undefined;

        const prodEntry = productPerfMap.get(prodKey) ?? {
          productId: prodKey,
          productName: item.productName,
          productSlug: item.productSlug,
          categoryName: cat?.name ?? 'غير مصنف',
          currency: item.currency as StoreCurrency,
          unitsSold: 0,
          ordersCount: 0,
          egpMinor: 0,
          usdMinor: 0,
          views: 0,
          lastPurchaseAt: null,
        };
        prodEntry.unitsSold += item.quantity;
        prodEntry.ordersCount += 1;
        if (item.currency === StoreCurrency.EGP) prodEntry.egpMinor += item.totalMinor;
        if (item.currency === StoreCurrency.USD) prodEntry.usdMinor += item.totalMinor;
        if (!prodEntry.lastPurchaseAt || d > prodEntry.lastPurchaseAt) {
          prodEntry.lastPurchaseAt = d;
        }
        productPerfMap.set(prodKey, prodEntry);

        if (meta?.categoryId) {
          const catEntry = categoryPerfMap.get(meta.categoryId) ?? {
            categoryId: meta.categoryId,
            categoryName: cat?.name ?? 'غير مصنف',
            unitsSold: 0,
            egpMinor: 0,
            usdMinor: 0,
          };
          catEntry.unitsSold += item.quantity;
          if (item.currency === StoreCurrency.EGP) catEntry.egpMinor += item.totalMinor;
          if (item.currency === StoreCurrency.USD) catEntry.usdMinor += item.totalMinor;
          categoryPerfMap.set(meta.categoryId, catEntry);
        }
      }
    }

    for (const curr of [StoreCurrency.EGP, StoreCurrency.USD]) {
      const bucket = revenueByCurrency[curr];
      bucket.averageOrderValueMinor =
        bucket.paidOrdersCount > 0
          ? Math.round(bucket.totalMinor / bucket.paidOrdersCount)
          : 0;
      if (bucket.previousTotalMinor > 0) {
        bucket.growthPercent = Number(
          (
            ((bucket.totalMinor - bucket.previousTotalMinor) * 100) /
            bucket.previousTotalMinor
          ).toFixed(1),
        );
      }
    }

    // Orders breakdowns
    const ordersByStatus: Record<string, number> = {};
    for (const s of Object.values(StoreOrderStatus)) ordersByStatus[s] = 0;

    const ordersByPaymentMethod: Record<string, number> = {};
    for (const m of Object.values(StorePaymentMethod)) ordersByPaymentMethod[m] = 0;

    const ordersByCurrency: Record<string, number> = { EGP: 0, USD: 0 };

    for (const o of orders) {
      ordersByStatus[o.orderStatus] = (ordersByStatus[o.orderStatus] ?? 0) + 1;
      ordersByPaymentMethod[o.paymentMethod] =
        (ordersByPaymentMethod[o.paymentMethod] ?? 0) + 1;
      ordersByCurrency[o.currency] = (ordersByCurrency[o.currency] ?? 0) + 1;
    }

    // Funnel & Product Views aggregation (distinct sessionIds per stage)
    const viewSessions = new Set<string>();
    const cartSessions = new Set<string>();
    const checkoutSessions = new Set<string>();
    const orderCreatedIds = new Set<string>();
    const paymentConfirmedIds = new Set<string>();

    for (const ev of events) {
      if (ev.eventType === 'PRODUCT_VIEW') {
        viewSessions.add(ev.sessionId);
        if (ev.productId && productPerfMap.has(ev.productId)) {
          productPerfMap.get(ev.productId)!.views += 1;
        }
      } else if (ev.eventType === 'ADD_TO_CART') {
        cartSessions.add(ev.sessionId);
      } else if (ev.eventType === 'CHECKOUT_STARTED') {
        checkoutSessions.add(ev.sessionId);
      } else if (ev.eventType === 'ORDER_CREATED' && ev.orderId) {
        orderCreatedIds.add(ev.orderId);
      } else if (ev.eventType === 'PAYMENT_CONFIRMED' && ev.orderId) {
        paymentConfirmedIds.add(ev.orderId);
      }
    }

    const productViewsCount = viewSessions.size;
    const addToCartCount = cartSessions.size;
    const checkoutStartedCount = checkoutSessions.size;
    const ordersCreatedCount = Math.max(orderCreatedIds.size, orders.length);
    const paidOrdersFunnelCount = Math.max(paymentConfirmedIds.size, paidOrders.length);

    const pct = (num: number, den: number) =>
      den > 0 ? Number(((num * 100) / den).toFixed(2)) : null;

    // Customer Aggregate Analytics (no PII exposed)
    const custOrdersCount = new Map<string, { total: number; paid: number }>();
    for (const o of orders) {
      const k = o.customerEmail.toLowerCase();
      const cur = custOrdersCount.get(k) ?? { total: 0, paid: 0 };
      cur.total += 1;
      if (o.paymentStatus === StorePaymentStatus.PAID) cur.paid += 1;
      custOrdersCount.set(k, cur);
    }
    const totalCustomers = custOrdersCount.size;
    const returningCustomers = Array.from(custOrdersCount.values()).filter(
      c => c.total > 1,
    ).length;
    const newCustomers = totalCustomers - returningCustomers;
    const repeatPurchaseRate = pct(returningCustomers, totalCustomers);
    const averageOrdersPerCustomer =
      totalCustomers > 0
        ? Number((orders.length / totalCustomers).toFixed(2))
        : 0;

    // Download Analytics
    const now = new Date();
    const dlByProductMap = new Map<
      string,
      { productId: string; productName: string; issuedLinks: number }
    >();
    for (const act of downloadActivities) {
      const meta = (act.metadata ?? {}) as { productId?: string };
      if (meta.productId) {
        const p = productMetaMap.get(meta.productId);
        const cur = dlByProductMap.get(meta.productId) ?? {
          productId: meta.productId,
          productName: p?.name ?? 'منتج رقمي',
          issuedLinks: 0,
        };
        cur.issuedLinks += 1;
        dlByProductMap.set(meta.productId, cur);
      }
    }

    const exhaustedEntitlements = entitlements.filter(
      e => e.downloadLimit !== -1 && e.downloadCount >= e.downloadLimit,
    ).length;
    const expiredEntitlements = entitlements.filter(
      e => Boolean(e.expiresAt && e.expiresAt <= now),
    ).length;
    const revokedEntitlements = entitlements.filter(e => !e.isActive).length;

    const allPerf = Array.from(productPerfMap.values());
    const bestSellingProducts = [...allPerf]
      .filter(p => p.unitsSold > 0)
      .sort((a, b) => b.unitsSold - a.unitsSold)
      .slice(0, 10);
    const highestRevenueProducts = [...allPerf]
      .filter(p => p.egpMinor > 0 || p.usdMinor > 0)
      .sort((a, b) => b.egpMinor + b.usdMinor - (a.egpMinor + a.usdMinor))
      .slice(0, 10);
    const mostViewedProducts = [...allPerf]
      .filter(p => p.views > 0)
      .sort((a, b) => b.views - a.views)
      .slice(0, 10);
    const highViewsLowSales = [...allPerf]
      .filter(p => p.views >= 5 && p.unitsSold === 0)
      .sort((a, b) => b.views - a.views)
      .slice(0, 10);
    const productsWithNoSales = [...allPerf]
      .filter(p => p.unitsSold === 0)
      .slice(0, 10);

    return {
      period: query.period,
      currencyFilter: query.currency,
      summary: {
        totalOrders: orders.length,
        paidOrders: paidOrders.length,
        pendingOrders: pendingOrders.length,
        rejectedOrders: rejectedOrders.length,
        refundedOrders: refundedOrders.length,
        totalProducts: allProducts.length,
        publishedProducts: allProducts.filter(
          p => p.status === StoreProductStatus.PUBLISHED,
        ).length,
        totalProductsSold,
        totalCustomers,
      },
      revenueByCurrency,
      revenueSeries: Array.from(dailyMap.values()).sort((a, b) =>
        a.date.localeCompare(b.date),
      ),
      revenueByWeek: Array.from(weeklyMap.values()).sort((a, b) =>
        a.week.localeCompare(b.week),
      ),
      revenueByMonth: Array.from(monthlyMap.values()).sort((a, b) =>
        a.month.localeCompare(b.month),
      ),
      ordersByStatus,
      ordersByPaymentMethod,
      ordersByCurrency,
      bestSellingProducts,
      highestRevenueProducts,
      mostViewedProducts,
      highViewsLowSales,
      productsWithNoSales,
      salesByCategory: Array.from(categoryPerfMap.values()).sort(
        (a, b) => b.unitsSold - a.unitsSold,
      ),
      customerMetrics: {
        totalCustomers,
        newCustomers,
        returningCustomers,
        repeatPurchaseRate,
        averageOrdersPerCustomer,
        clvEgpMinor:
          totalCustomers > 0
            ? Math.round(revenueByCurrency.EGP.totalMinor / totalCustomers)
            : 0,
        clvUsdMinor:
          totalCustomers > 0
            ? Math.round(revenueByCurrency.USD.totalMinor / totalCustomers)
            : 0,
      },
      downloadMetrics: {
        downloadLinksIssued: downloadActivities.length,
        totalEntitlements: entitlements.length,
        exhaustedEntitlements,
        expiredEntitlements,
        revokedEntitlements,
        downloadsByProduct: Array.from(dlByProductMap.values()).sort(
          (a, b) => b.issuedLinks - a.issuedLinks,
        ),
      },
      funnel: {
        productViews: productViewsCount,
        addToCart: addToCartCount,
        checkoutStarted: checkoutStartedCount,
        ordersCreated: ordersCreatedCount,
        paidOrders: paidOrdersFunnelCount,
        addToCartRate: pct(addToCartCount, productViewsCount),
        checkoutCompletionRate: pct(ordersCreatedCount, checkoutStartedCount),
        paymentConversionRate: pct(paidOrdersFunnelCount, ordersCreatedCount),
      },
      recentOrders: orders.slice(0, 8).map(o => ({
        id: o.id,
        orderNumber: o.orderNumber,
        customerName: o.customerName,
        customerEmail: o.customerEmail,
        totalMinor: o.totalMinor,
        currency: o.currency,
        paymentStatus: o.paymentStatus,
        orderStatus: o.orderStatus,
        createdAt: o.createdAt,
      })),
    };
  }

  static async exportReportCsv(query: ExportCsvQueryDto): Promise<{
    filename: string;
    csv: string;
  }> {
    const today = new Date().toISOString().slice(0, 10);
    const filename = `fivecode-${query.report}-${today}.csv`;

    if (query.report === 'orders') {
      const { from, to } = resolveDateRange(query);
      const orders = await prisma.storeOrder.findMany({
        where: {
          createdAt: from ? { gte: from, lte: to } : { lte: to },
          ...(query.currency !== 'ALL'
            ? { currency: query.currency as StoreCurrency }
            : {}),
        },
        orderBy: { createdAt: 'desc' },
      });
      const headers = [
        'OrderNumber',
        'CustomerName',
        'CustomerEmail',
        'CustomerPhone',
        'Country',
        'Currency',
        'TotalMinor',
        'PaymentMethod',
        'PaymentStatus',
        'OrderStatus',
        'CreatedAt',
      ];
      const rows = orders.map(o =>
        [
          o.orderNumber,
          o.customerName,
          o.customerEmail,
          o.customerPhone,
          o.customerCountry,
          o.currency,
          o.totalMinor,
          o.paymentMethod,
          o.paymentStatus,
          o.orderStatus,
          new Date(o.createdAt).toISOString(),
        ]
          .map(sanitizeCsvCell)
          .join(','),
      );
      return { filename, csv: [headers.join(','), ...rows].join('\n') };
    }

    const analytics = await this.getDashboardAndAnalytics(query);

    if (query.report === 'revenue') {
      const headers = ['Date', 'EGP_Minor', 'USD_Minor', 'PaidOrders', 'TotalOrders'];
      const rows = analytics.revenueSeries.map(r =>
        [r.date, r.egpMinor, r.usdMinor, r.paidOrders, r.totalOrders]
          .map(sanitizeCsvCell)
          .join(','),
      );
      return { filename, csv: [headers.join(','), ...rows].join('\n') };
    }

    if (query.report === 'products') {
      const headers = [
        'ProductName',
        'Category',
        'Currency',
        'UnitsSold',
        'OrdersCount',
        'EGP_Minor',
        'USD_Minor',
        'Views',
      ];
      const rows = analytics.bestSellingProducts.map(p =>
        [
          p.productName,
          p.categoryName,
          p.currency,
          p.unitsSold,
          p.ordersCount,
          p.egpMinor,
          p.usdMinor,
          p.views,
        ]
          .map(sanitizeCsvCell)
          .join(','),
      );
      return { filename, csv: [headers.join(','), ...rows].join('\n') };
    }

    if (query.report === 'downloads') {
      const headers = ['ProductName', 'DownloadLinksIssued'];
      const rows = analytics.downloadMetrics.downloadsByProduct.map(d =>
        [d.productName, d.issuedLinks].map(sanitizeCsvCell).join(','),
      );
      return { filename, csv: [headers.join(','), ...rows].join('\n') };
    }

    // customers summary
    const orders = await prisma.storeOrder.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        customerName: true,
        customerEmail: true,
        customerCountry: true,
        currency: true,
        totalMinor: true,
        paymentStatus: true,
      },
    });
    const custMap = new Map<
      string,
      { name: string; email: string; country: string; orders: number; egp: number; usd: number }
    >();
    for (const o of orders) {
      const k = o.customerEmail.toLowerCase();
      const cur = custMap.get(k) ?? {
        name: o.customerName,
        email: o.customerEmail,
        country: o.customerCountry,
        orders: 0,
        egp: 0,
        usd: 0,
      };
      cur.orders += 1;
      if (o.paymentStatus === StorePaymentStatus.PAID) {
        if (o.currency === StoreCurrency.EGP) cur.egp += o.totalMinor;
        if (o.currency === StoreCurrency.USD) cur.usd += o.totalMinor;
      }
      custMap.set(k, cur);
    }
    const headers = ['Name', 'Email', 'Country', 'TotalOrders', 'Paid_EGP_Minor', 'Paid_USD_Minor'];
    const rows = Array.from(custMap.values()).map(c =>
      [c.name, c.email, c.country, c.orders, c.egp, c.usd]
        .map(sanitizeCsvCell)
        .join(','),
    );
    return { filename, csv: [headers.join(','), ...rows].join('\n') };
  }
}
