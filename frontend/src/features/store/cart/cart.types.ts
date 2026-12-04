import type { StoreCurrency, StoreProductType } from '../store.types';

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  thumbnail?: string | null;
  productType: StoreProductType;
  currency: StoreCurrency;
  quantity: number;
  categoryName?: string | null;
  technologies: string[];
  maxLicenses?: number | null;
  // Display-only snapshot prices; backend /orders/validate is authoritative
  displayOriginalPriceMinor: number;
  displaySalePriceMinor?: number | null;
}

export interface ValidatedOrderItem {
  productId: string;
  productName: string;
  productSlug: string;
  productType: StoreProductType;
  thumbnail?: string | null;
  quantity: number;
  unitPriceMinor: number;
  discountMinor: number;
  totalMinor: number;
  currency: StoreCurrency;
}

export interface ValidatedOrderSummary {
  currency: StoreCurrency;
  subtotalMinor: number;
  discountMinor: number;
  totalMinor: number;
  items: ValidatedOrderItem[];
}

export interface CheckoutOrderPayload {
  items: Array<{
    productId: string;
    quantity: number;
  }>;
}
