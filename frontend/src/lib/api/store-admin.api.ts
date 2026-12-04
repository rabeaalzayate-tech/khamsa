import { apiClient } from '../axios/client';
import { ApiResponse, PaginatedResult } from '@/types/api';
import type {
  StoreCategory,
  StoreCurrency,
  StoreInstallationStatus,
  StoreLicenseStatus,
  StoreLicenseType,
  StoreProduct,
  StoreProductStatus,
  StoreProductType,
  StoreQuoteStatus,
} from '@/features/store/store.types';
import type {
  CustomerOrder,
  StoreOrderStatus,
  StorePaymentMethod,
  StorePaymentStatus,
} from '@/features/store/orders/order.utils';

export interface DigitalFileMeta {
  id: string;
  key: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  version: string;
  uploadedAt: string;
}

export interface AdminStoreProduct extends StoreProduct {
  digitalFiles: DigitalFileMeta[];
}

export interface AdminOrderSummary {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry: string;
  currency: StoreCurrency;
  subtotalMinor: number;
  discountMinor: number;
  totalMinor: number;
  paymentMethod: StorePaymentMethod;
  paymentStatus: StorePaymentStatus;
  orderStatus: StoreOrderStatus;
  createdAt: string;
  updatedAt: string;
  payments?: Array<{
    id: string;
    method: StorePaymentMethod;
    status: StorePaymentStatus;
    reference?: string | null;
    notes?: string | null;
    createdAt: string;
  }>;
  _count?: { items: number };
}

export interface AdminOrderDetail extends CustomerOrder {
  internalNotes?: string | null;
  tokenMeta?: {
    status: 'ACTIVE' | 'REVOKED' | 'EXPIRED';
    tokenCreatedAt: string;
    tokenExpiresAt?: string | null;
    tokenRevokedAt?: string | null;
    tokenLastUsedAt?: string | null;
  };
  payments: Array<{
    id: string;
    method: StorePaymentMethod;
    amountMinor: number;
    currency: StoreCurrency;
    status: StorePaymentStatus;
    reference?: string | null;
    verifiedAt?: string | null;
    notes?: string | null;
    createdAt: string;
    verifiedBy?: { id: string; name: string; email: string } | null;
  }>;
  downloads: Array<{
    id: string;
    productId: string;
    isActive: boolean;
    downloadLimit: number;
    downloadCount: number;
    expiresAt?: string | null;
    lastDownloadAt?: string | null;
  }>;
  activities: Array<{
    id: string;
    action: string;
    fromStatus?: string | null;
    toStatus?: string | null;
    actorType: string;
    metadata?: Record<string, unknown> | null;
    createdAt: string;
    actor?: { id: string; name: string; email: string } | null;
  }>;
}

export interface ProductPerformanceRow {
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
  lastPurchaseAt: string | null;
}

export interface StoreAnalyticsData {
  period: string;
  currencyFilter: 'ALL' | 'EGP' | 'USD';
  summary: {
    totalOrders: number;
    paidOrders: number;
    pendingOrders: number;
    rejectedOrders: number;
    refundedOrders: number;
    totalProducts: number;
    publishedProducts: number;
    totalProductsSold: number;
    totalCustomers: number;
  };
  revenueByCurrency: {
    EGP: {
      totalMinor: number;
      paidOrdersCount: number;
      averageOrderValueMinor: number;
      previousTotalMinor: number;
      growthPercent: number | null;
    };
    USD: {
      totalMinor: number;
      paidOrdersCount: number;
      averageOrderValueMinor: number;
      previousTotalMinor: number;
      growthPercent: number | null;
    };
  };
  revenueSeries: Array<{
    date: string;
    egpMinor: number;
    usdMinor: number;
    paidOrders: number;
    totalOrders: number;
  }>;
  revenueByWeek: Array<{
    week: string;
    egpMinor: number;
    usdMinor: number;
    paidOrders: number;
  }>;
  revenueByMonth: Array<{
    month: string;
    egpMinor: number;
    usdMinor: number;
    paidOrders: number;
  }>;
  ordersByStatus: Record<string, number>;
  ordersByPaymentMethod: Record<string, number>;
  ordersByCurrency: Record<string, number>;
  bestSellingProducts: ProductPerformanceRow[];
  highestRevenueProducts: ProductPerformanceRow[];
  mostViewedProducts: ProductPerformanceRow[];
  highViewsLowSales: ProductPerformanceRow[];
  productsWithNoSales: ProductPerformanceRow[];
  salesByCategory: Array<{
    categoryId: string;
    categoryName: string;
    unitsSold: number;
    egpMinor: number;
    usdMinor: number;
  }>;
  customerMetrics: {
    totalCustomers: number;
    newCustomers: number;
    returningCustomers: number;
    repeatPurchaseRate: number | null;
    averageOrdersPerCustomer: number;
    clvEgpMinor: number;
    clvUsdMinor: number;
  };
  downloadMetrics: {
    downloadLinksIssued: number;
    totalEntitlements: number;
    exhaustedEntitlements: number;
    expiredEntitlements: number;
    revokedEntitlements: number;
    downloadsByProduct: Array<{
      productId: string;
      productName: string;
      issuedLinks: number;
    }>;
  };
  funnel: {
    productViews: number;
    addToCart: number;
    checkoutStarted: number;
    ordersCreated: number;
    paidOrders: number;
    addToCartRate: number | null;
    checkoutCompletionRate: number | null;
    paymentConversionRate: number | null;
  };
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    customerName: string;
    customerEmail: string;
    totalMinor: number;
    currency: StoreCurrency;
    paymentStatus: StorePaymentStatus;
    orderStatus: StoreOrderStatus;
    createdAt: string;
  }>;
}

export interface AdminCustomerRow {
  email: string;
  name: string;
  phone: string;
  country: string;
  totalOrders: number;
  paidOrders: number;
  totalPaidEgpMinor: number;
  totalPaidUsdMinor: number;
  lastPurchaseAt: string;
}

export interface AdminStoreSettings {
  id: string;
  storeName: string;
  storeDescription?: string | null;
  whatsappNumber: string;
  defaultCurrency: StoreCurrency;
  supportedCurrencies: StoreCurrency[];
  storeEmail?: string | null;
  supportInfo?: string | null;
  orderNumberPrefix: string;
  downloadExpiryDays: number;
  maxDownloadAttempts: number;
  isStoreAvailable: boolean;
}

export interface AdminOrderNotificationItem {
  id: string;
  action: 'ORDER_CREATED' | 'PAYMENT_PROOF_SUBMITTED' | 'PAYMENT_CONFIRMED' | 'PAYMENT_REJECTED' | string;
  title: string;
  orderId: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  currency: StoreCurrency;
  totalMinor: number;
  paymentStatus: StorePaymentStatus;
  orderStatus: StoreOrderStatus;
  paymentReference?: string | null;
  isActionRequired: boolean;
  createdAt: string;
}

export interface AdminOrderNotificationsResponse {
  summary: {
    unreadCount: number;
    newOrdersCount: number;
    awaitingPaymentReviewCount: number;
  };
  items: AdminOrderNotificationItem[];
}

export const storeAdminApi = {
  // Analytics & Dashboard
  getAnalytics: async (params?: {
    period?: string;
    currency?: 'ALL' | 'EGP' | 'USD';
    dateFrom?: string;
    dateTo?: string;
  }): Promise<ApiResponse<StoreAnalyticsData>> => {
    const res = await apiClient.get<ApiResponse<StoreAnalyticsData>>(
      '/admin/store/analytics',
      { params },
    );
    return res.data;
  },

  exportOrdersCsv: async (params?: {
    report?: 'revenue' | 'orders' | 'products' | 'customers' | 'downloads';
    period?: string;
    currency?: 'ALL' | 'EGP' | 'USD';
    dateFrom?: string;
    dateTo?: string;
  }): Promise<Blob> => {
    const res = await apiClient.get('/admin/store/analytics/export-csv', {
      params,
      responseType: 'blob',
    });
    return res.data;
  },

  // Products
  getProducts: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    categoryId?: string;
    status?: StoreProductStatus;
    sort?: string;
  }): Promise<ApiResponse<PaginatedResult<AdminStoreProduct>>> => {
    const res = await apiClient.get<ApiResponse<PaginatedResult<AdminStoreProduct>>>(
      '/admin/store/products',
      { params },
    );
    return res.data;
  },

  getProductById: async (id: string): Promise<ApiResponse<AdminStoreProduct>> => {
    const res = await apiClient.get<ApiResponse<AdminStoreProduct>>(
      `/admin/store/products/${id}`,
    );
    return res.data;
  },

  createProduct: async (
    payload: Record<string, unknown>,
  ): Promise<ApiResponse<AdminStoreProduct>> => {
    const res = await apiClient.post<ApiResponse<AdminStoreProduct>>(
      '/admin/store/products',
      payload,
    );
    return res.data;
  },

  updateProduct: async (
    id: string,
    payload: Record<string, unknown>,
  ): Promise<ApiResponse<AdminStoreProduct>> => {
    const res = await apiClient.patch<ApiResponse<AdminStoreProduct>>(
      `/admin/store/products/${id}`,
      payload,
    );
    return res.data;
  },

  publishProduct: async (id: string): Promise<ApiResponse<AdminStoreProduct>> => {
    const res = await apiClient.patch<ApiResponse<AdminStoreProduct>>(
      `/admin/store/products/${id}/publish`,
    );
    return res.data;
  },

  unpublishProduct: async (id: string): Promise<ApiResponse<AdminStoreProduct>> => {
    const res = await apiClient.patch<ApiResponse<AdminStoreProduct>>(
      `/admin/store/products/${id}/unpublish`,
    );
    return res.data;
  },

  duplicateProduct: async (id: string): Promise<ApiResponse<AdminStoreProduct>> => {
    const res = await apiClient.post<ApiResponse<AdminStoreProduct>>(
      `/admin/store/products/${id}/duplicate`,
    );
    return res.data;
  },

  bulkUpdateProducts: async (
    ids: string[],
    action: 'publish' | 'unpublish' | 'archive' | 'feature' | 'unfeature',
  ): Promise<ApiResponse<{ updatedCount: number; action: string }>> => {
    const res = await apiClient.post<
      ApiResponse<{ updatedCount: number; action: string }>
    >('/admin/store/products/bulk', { ids, action });
    return res.data;
  },

  deleteProduct: async (id: string): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.delete<ApiResponse<unknown>>(
      `/admin/store/products/${id}`,
    );
    return res.data;
  },

  // Private R2 Digital Files
  uploadPrivateFile: async (
    productId: string,
    file: File,
    version?: string,
  ): Promise<ApiResponse<DigitalFileMeta>> => {
    const formData = new FormData();
    formData.append('file', file);
    if (version) formData.append('version', version);
    const res = await apiClient.post<ApiResponse<DigitalFileMeta>>(
      `/admin/store/downloads/products/${productId}/files`,
      formData,
    );
    return res.data;
  },

  deletePrivateFile: async (
    productId: string,
    fileId: string,
  ): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.delete<ApiResponse<unknown>>(
      `/admin/store/downloads/products/${productId}/files/${fileId}`,
    );
    return res.data;
  },

  // Categories
  getCategories: async (): Promise<ApiResponse<StoreCategory[]>> => {
    const res = await apiClient.get<ApiResponse<StoreCategory[]>>(
      '/admin/store/categories',
      { params: { includeInactive: 'true' } },
    );
    return res.data;
  },

  createCategory: async (
    payload: Record<string, unknown>,
  ): Promise<ApiResponse<StoreCategory>> => {
    const res = await apiClient.post<ApiResponse<StoreCategory>>(
      '/admin/store/categories',
      payload,
    );
    return res.data;
  },

  updateCategory: async (
    id: string,
    payload: Record<string, unknown>,
  ): Promise<ApiResponse<StoreCategory>> => {
    const res = await apiClient.patch<ApiResponse<StoreCategory>>(
      `/admin/store/categories/${id}`,
      payload,
    );
    return res.data;
  },

  deleteCategory: async (id: string): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.delete<ApiResponse<unknown>>(
      `/admin/store/categories/${id}`,
    );
    return res.data;
  },

  // Orders & Payments
  getOrders: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    currency?: StoreCurrency;
    orderStatus?: StoreOrderStatus;
    paymentStatus?: StorePaymentStatus;
    paymentMethod?: StorePaymentMethod;
  }): Promise<ApiResponse<PaginatedResult<AdminOrderSummary>>> => {
    const res = await apiClient.get<ApiResponse<PaginatedResult<AdminOrderSummary>>>(
      '/admin/store/orders',
      { params },
    );
    return res.data;
  },

  getOrderById: async (id: string): Promise<ApiResponse<AdminOrderDetail>> => {
    const res = await apiClient.get<ApiResponse<AdminOrderDetail>>(
      `/admin/store/orders/${id}`,
    );
    return res.data;
  },

  getOrderNotifications: async (
    limit = 25,
  ): Promise<ApiResponse<AdminOrderNotificationsResponse>> => {
    const res = await apiClient.get<ApiResponse<AdminOrderNotificationsResponse>>(
      '/admin/store/orders/notifications',
      { params: { limit } },
    );
    return res.data;
  },

  listPayments: async (params?: {
    page?: number;
    limit?: number;
    status?: StorePaymentStatus;
  }): Promise<ApiResponse<PaginatedResult<unknown>>> => {
    const res = await apiClient.get('/admin/store/payments', { params });
    return res.data;
  },

  confirmPayment: async (
    orderId: string,
    payload: { reference?: string; notes?: string },
  ): Promise<ApiResponse<CustomerOrder>> => {
    const res = await apiClient.post<ApiResponse<CustomerOrder>>(
      `/admin/store/payments/orders/${orderId}/confirm`,
      payload,
    );
    return res.data;
  },

  rejectPayment: async (
    orderId: string,
    payload: { reference?: string; notes: string },
  ): Promise<ApiResponse<CustomerOrder>> => {
    const res = await apiClient.post<ApiResponse<CustomerOrder>>(
      `/admin/store/payments/orders/${orderId}/reject`,
      payload,
    );
    return res.data;
  },

  updateOrderStatus: async (
    orderId: string,
    payload: { orderStatus: StoreOrderStatus; notes?: string },
  ): Promise<ApiResponse<CustomerOrder>> => {
    const res = await apiClient.patch<ApiResponse<CustomerOrder>>(
      `/admin/store/orders/${orderId}/status`,
      payload,
    );
    return res.data;
  },

  updateOrderNotes: async (
    orderId: string,
    internalNotes: string,
  ): Promise<ApiResponse<CustomerOrder>> => {
    const res = await apiClient.post<ApiResponse<CustomerOrder>>(
      `/admin/store/orders/${orderId}/notes`,
      { internalNotes },
    );
    return res.data;
  },

  reissueGuestToken: async (
    orderId: string,
    payload?: { reason?: string; expiryDays?: number },
  ): Promise<
    ApiResponse<{
      orderNumber: string;
      claimCode: string;
      claimExpiresAt: string;
      tokenExpiresAt: string;
    }>
  > => {
    const res = await apiClient.post(
      `/admin/store/orders/${orderId}/token/reissue`,
      payload ?? {},
    );
    return res.data;
  },

  revokeGuestToken: async (
    orderId: string,
    payload?: { reason?: string },
  ): Promise<ApiResponse<{ orderNumber: string; revokedAt: string }>> => {
    const res = await apiClient.post(
      `/admin/store/orders/${orderId}/token/revoke`,
      payload ?? {},
    );
    return res.data;
  },

  // Customers
  getCustomers: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<ApiResponse<PaginatedResult<AdminCustomerRow>>> => {
    const res = await apiClient.get<ApiResponse<PaginatedResult<AdminCustomerRow>>>(
      '/admin/store/customers',
      { params },
    );
    return res.data;
  },

  // Settings
  getSettings: async (): Promise<ApiResponse<AdminStoreSettings>> => {
    const res = await apiClient.get<ApiResponse<AdminStoreSettings>>(
      '/admin/store/settings',
    );
    return res.data;
  },

  updateSettings: async (
    payload: Partial<AdminStoreSettings>,
  ): Promise<ApiResponse<AdminStoreSettings>> => {
    const res = await apiClient.patch<ApiResponse<AdminStoreSettings>>(
      '/admin/store/settings',
      payload,
    );
    return res.data;
  },

  // Admin Downloads Monitoring
  getDownloads: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: 'active' | 'expired' | 'revoked' | 'exhausted';
  }): Promise<
    ApiResponse<
      PaginatedResult<{
        id: string;
        orderId: string;
        productId: string;
        customerEmail: string;
        isActive: boolean;
        downloadLimit: number;
        downloadCount: number;
        expiresAt?: string | null;
        lastDownloadAt?: string | null;
        createdAt: string;
        order: {
          id: string;
          orderNumber: string;
          customerName: string;
          customerEmail: string;
          paymentStatus: string;
        };
        product: {
          id: string;
          name: string;
          slug: string;
          version: string;
        };
      }>
    >
  > => {
    const res = await apiClient.get('/admin/store/downloads', { params });
    return res.data;
  },

  toggleEntitlementStatus: async (
    id: string,
    payload: { isActive: boolean; reason?: string },
  ): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.patch(`/admin/store/downloads/${id}/status`, payload);
    return res.data;
  },

  extendEntitlement: async (
    id: string,
    payload: { extendDays?: number; newDownloadLimit?: number; reason?: string },
  ): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.post(`/admin/store/downloads/${id}/extend`, payload);
    return res.data;
  },

  getEntitlementHistory: async (
    id: string,
  ): Promise<
    ApiResponse<{
      history: Array<{
        id: string;
        action: string;
        actorType: string;
        createdAt: string;
        metadata?: Record<string, unknown> | null;
        actor?: { id: string; name: string; email: string } | null;
      }>;
    }>
  > => {
    const res = await apiClient.get(`/admin/store/downloads/${id}/history`);
    return res.data;
  },

  // Licenses (ADMIN ONLY)
  listLicenses: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: StoreLicenseStatus;
    productId?: string;
    licenseType?: StoreLicenseType;
    expiringWithinDays?: number;
  }): Promise<
    ApiResponse<
      PaginatedResult<{
        id: string;
        orderId: string;
        productId: string;
        customerEmail: string;
        licenseKeyLast4: string;
        licenseType: StoreLicenseType;
        status: StoreLicenseStatus;
        effectiveStatus: StoreLicenseStatus;
        maxActivations: number;
        currentActivations: number;
        issuedAt: string;
        expiresAt?: string | null;
        product: { id: string; name: string; slug: string; version: string };
        order: { id: string; orderNumber: string; paymentStatus: string };
      }>
    >
  > => {
    const res = await apiClient.get('/admin/store/licenses', { params });
    return res.data;
  },

  getLicenseById: async (id: string): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.get(`/admin/store/licenses/${id}`);
    return res.data;
  },

  revokeLicense: async (id: string, reason?: string): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.post(`/admin/store/licenses/${id}/revoke`, { reason });
    return res.data;
  },

  restoreLicense: async (id: string): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.post(`/admin/store/licenses/${id}/restore`);
    return res.data;
  },

  extendLicense: async (
    id: string,
    payload: { extendDays: number; reason?: string },
  ): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.post(`/admin/store/licenses/${id}/extend`, payload);
    return res.data;
  },

  resetLicenseActivations: async (
    id: string,
    reason?: string,
  ): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.post(`/admin/store/licenses/${id}/reset-activations`, {
      reason,
    });
    return res.data;
  },

  // Installation delivery status
  updateOrderItemInstallation: async (
    orderId: string,
    itemId: string,
    payload: {
      installationStatus: StoreInstallationStatus;
      installationNotes?: string;
    },
  ): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.patch(
      `/admin/store/orders/${orderId}/items/${itemId}/installation`,
      payload,
    );
    return res.data;
  },

  // Product Versions
  publishProductVersion: async (
    productId: string,
    payload: {
      version: string;
      releaseNotes?: string;
      changelog: string[];
      minimumRequirements?: string[];
      isPaidUpdate?: boolean;
    },
  ): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.post(`/admin/store/versions/product/${productId}`, payload);
    return res.data;
  },

  // Quotes
  listQuotes: async (params?: {
    page?: number;
    limit?: number;
    status?: StoreQuoteStatus;
  }): Promise<ApiResponse<PaginatedResult<unknown>>> => {
    const res = await apiClient.get('/admin/store/quotes', { params });
    return res.data;
  },

  updateQuote: async (
    id: string,
    payload: {
      status?: StoreQuoteStatus;
      quotedAmountMinor?: number;
      quotedCurrency?: StoreCurrency;
      adminNotes?: string;
    },
  ): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.patch(`/admin/store/quotes/${id}`, payload);
    return res.data;
  },
};

export type { StoreProductType };
