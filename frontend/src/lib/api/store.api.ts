import { apiClient, API_BASE_URL } from '../axios/client';
import { ApiResponse, PaginatedResult } from '@/types/api';
import type {
  CustomerSoftwareLicense,
  PublicProductVersion,
  StoreCategory,
  StoreProduct,
  StoreProductsQueryParams,
  StorePublicSettings,
} from '@/features/store/store.types';
import type {
  CheckoutOrderPayload,
  ValidatedOrderSummary,
} from '@/features/store/cart/cart.types';
import type {
  CheckoutSubmitPayload,
  CheckoutSubmitResponse,
  CustomerOrder,
  StorePaymentMethod,
} from '@/features/store/orders/order.utils';

export const storeApi = {
  getCategories: async (): Promise<ApiResponse<StoreCategory[]>> => {
    const res = await apiClient.get<ApiResponse<StoreCategory[]>>('/public/store/categories');
    return res.data;
  },

  getCategoryBySlug: async (slug: string): Promise<ApiResponse<StoreCategory>> => {
    const res = await apiClient.get<ApiResponse<StoreCategory>>(
      `/public/store/categories/${encodeURIComponent(slug)}`,
    );
    return res.data;
  },

  getProducts: async (
    params?: StoreProductsQueryParams,
  ): Promise<ApiResponse<PaginatedResult<StoreProduct>>> => {
    const res = await apiClient.get<ApiResponse<PaginatedResult<StoreProduct>>>(
      '/public/store/products',
      { params },
    );
    return res.data;
  },

  getFeaturedProducts: async (limit = 6): Promise<ApiResponse<StoreProduct[]>> => {
    const res = await apiClient.get<ApiResponse<StoreProduct[]>>(
      '/public/store/products/featured',
      { params: { limit } },
    );
    return res.data;
  },

  getBestSellers: async (limit = 6): Promise<ApiResponse<StoreProduct[]>> => {
    const res = await apiClient.get<ApiResponse<StoreProduct[]>>(
      '/public/store/products/best-sellers',
      { params: { limit } },
    );
    return res.data;
  },

  getProductBySlug: async (slug: string): Promise<ApiResponse<StoreProduct>> => {
    const res = await apiClient.get<ApiResponse<StoreProduct>>(
      `/public/store/products/${encodeURIComponent(slug)}`,
    );
    return res.data;
  },

  getPublicSettings: async (): Promise<ApiResponse<StorePublicSettings>> => {
    const res = await apiClient.get<ApiResponse<StorePublicSettings>>('/public/store/settings');
    return res.data;
  },

  validateOrderItems: async (
    payload: CheckoutOrderPayload,
  ): Promise<ApiResponse<ValidatedOrderSummary>> => {
    const res = await apiClient.post<ApiResponse<ValidatedOrderSummary>>(
      '/public/store/orders/validate',
      payload,
    );
    return res.data;
  },

  submitCheckout: async (
    payload: CheckoutSubmitPayload,
  ): Promise<ApiResponse<CheckoutSubmitResponse>> => {
    const res = await apiClient.post<ApiResponse<CheckoutSubmitResponse>>(
      '/public/store/orders/checkout',
      payload,
    );
    return res.data;
  },

  getMyOrders: async (): Promise<ApiResponse<CustomerOrder[]>> => {
    const res = await apiClient.get<ApiResponse<CustomerOrder[]>>(
      '/public/store/orders/my-orders',
    );
    return res.data;
  },

  claimGuestOrder: async (
    claimCode: string,
  ): Promise<ApiResponse<{ orderNumber: string; tokenExpiresAt: string }>> => {
    const res = await apiClient.post('/public/store/orders/claim', { claimCode });
    return res.data;
  },

  verifyOrderAccess: async (
    orderNumber: string,
  ): Promise<ApiResponse<CustomerOrder>> => {
    const res = await apiClient.get<ApiResponse<CustomerOrder>>(
      `/public/store/orders/${encodeURIComponent(orderNumber)}`,
    );
    return res.data;
  },

  submitPaymentProof: async (
    orderNumber: string,
    payload: {
      paymentMethod?: StorePaymentMethod;
      reference: string;
      notes?: string;
    },
  ): Promise<ApiResponse<CustomerOrder>> => {
    const res = await apiClient.post<ApiResponse<CustomerOrder>>(
      `/public/store/orders/${encodeURIComponent(orderNumber)}/payment-proof`,
      payload,
    );
    return res.data;
  },

  listCustomerDownloads: async (
    orderNumber: string,
  ): Promise<
    ApiResponse<{
      orderNumber: string;
      paymentStatus: string;
      createdAt: string;
      entitlements: Array<{
        id: string;
        productId: string;
        product: {
          id: string;
          name: string;
          slug: string;
          version: string;
          thumbnail?: string | null;
        } | null;
        isActive: boolean;
        isExpired: boolean;
        isExhausted: boolean;
        downloadLimit: number;
        downloadCount: number;
        remainingDownloads: number | null;
        expiresAt?: string | null;
        lastDownloadAt?: string | null;
        files: Array<{
          id: string;
          originalName: string;
          mimeType: string;
          size: number;
          version: string;
        }>;
      }>;
    }>
  > => {
    const res = await apiClient.post('/public/store/downloads/list', {
      orderNumber,
    });
    return res.data;
  },

  generateDownloadUrl: async (payload: {
    orderNumber: string;
    productId: string;
    fileId: string;
  }): Promise<
    ApiResponse<{
      downloadUrl: string;
      expiresInSeconds: number;
      filename: string;
      remainingDownloads: number | null;
    }>
  > => {
    const res = await apiClient.post('/public/store/downloads/generate', payload);
    return res.data;
  },

  getMyLicenses: async (): Promise<
    ApiResponse<{
      licenses: CustomerSoftwareLicense[];
      supportInfo: {
        storeEmail?: string | null;
        whatsappNumber?: string | null;
        supportInfo?: string | null;
      } | null;
    }>
  > => {
    const res = await apiClient.get('/public/store/licenses/my-licenses');
    return res.data;
  },

  rotateCustomerLicenseKey: async (
    licenseId: string,
  ): Promise<
    ApiResponse<{
      licenseId: string;
      rawLicenseKey: string;
      licenseKeyLast4: string;
    }>
  > => {
    const res = await apiClient.post(`/public/store/licenses/${licenseId}/rotate-key`);
    return res.data;
  },

  activateLicense: async (payload: {
    licenseKey: string;
    identifier: string;
    activationType?: 'DEVICE' | 'DOMAIN' | 'USER';
    label?: string;
  }): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.post('/public/store/licenses/activate', payload);
    return res.data;
  },

  deactivateLicense: async (payload: {
    licenseKey: string;
    identifier: string;
  }): Promise<ApiResponse<unknown>> => {
    const res = await apiClient.post('/public/store/licenses/deactivate', payload);
    return res.data;
  },

  getProductVersions: async (
    productId: string,
  ): Promise<ApiResponse<PublicProductVersion[]>> => {
    const res = await apiClient.get(`/public/store/versions/product/${productId}`);
    return res.data;
  },

  submitQuoteRequest: async (payload: {
    productId?: string | null;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    customerCountry: string;
    requirements: string;
    budgetRange?: string;
  }): Promise<ApiResponse<{ id: string; quoteNumber: string }>> => {
    const res = await apiClient.post('/public/store/quotes', payload);
    return res.data;
  },
};

// Server-side fetch helpers for Next.js SSR / Metadata / Sitemap
async function fetchStoreServer<T>(path: string, revalidate = 60): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      next: { revalidate },
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiResponse<T>;
    return json.success ? json.data : null;
  } catch {
    return null;
  }
}

export const storeServerApi = {
  getCategories: () => fetchStoreServer<StoreCategory[]>('/public/store/categories'),
  getCategoryBySlug: (slug: string) =>
    fetchStoreServer<StoreCategory>(`/public/store/categories/${encodeURIComponent(slug)}`),
  getProductBySlug: (slug: string) =>
    fetchStoreServer<StoreProduct>(`/public/store/products/${encodeURIComponent(slug)}`),
  getFeaturedProducts: (limit = 6) =>
    fetchStoreServer<StoreProduct[]>(`/public/store/products/featured?limit=${limit}`),
  getBestSellers: (limit = 6) =>
    fetchStoreServer<StoreProduct[]>(`/public/store/products/best-sellers?limit=${limit}`),
  getProducts: (queryString = '') =>
    fetchStoreServer<PaginatedResult<StoreProduct>>(
      `/public/store/products${queryString ? `?${queryString}` : ''}`,
    ),
  getPublicSettings: () =>
    fetchStoreServer<StorePublicSettings>('/public/store/settings', 300),
};
