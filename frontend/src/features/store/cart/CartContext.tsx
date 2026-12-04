'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { z } from 'zod';
import { Toast } from '@/components/ui/Toast';
import {
  getEffectivePriceMinor,
  type StoreProduct,
} from '../store.types';
import type { CartItem, CheckoutOrderPayload } from './cart.types';
import { trackStoreFunnelEvent } from '../analytics/funnel-tracker';

const CART_STORAGE_KEY = 'fivecode_store_cart_v1';

const storedCartItemSchema = z.object({
  productId: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  thumbnail: z.string().nullable().optional(),
  productType: z.enum([
    'FRONTEND_SOURCE',
    'BACKEND_SOURCE',
    'FULL_STACK',
    'UI_TEMPLATE',
    'SCRIPT',
    'STARTER_KIT',
    'GRADUATION_PROJECT',
    'DIGITAL_DOCUMENT',
    'OTHER',
    'DIGITAL_ASSET',
    'SOFTWARE_SYSTEM',
    'SOURCE_CODE',
    'VIDEO_TEMPLATE',
    'GRAPHIC_ASSET',
    'MOBILE_APPLICATION',
    'SAAS_STARTER_KIT',
    'DIGITAL_SERVICE',
    'CUSTOM_SOFTWARE',
  ]),
  currency: z.enum(['EGP', 'USD']),
  quantity: z.number().int().min(1).max(100),
  categoryName: z.string().nullable().optional(),
  technologies: z.array(z.string()).default([]),
  maxLicenses: z.number().int().positive().nullable().optional(),
  displayOriginalPriceMinor: z.number().int().nonnegative(),
  displaySalePriceMinor: z.number().int().nonnegative().nullable().optional(),
});

const storedCartSchema = z.array(storedCartItemSchema);

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
}

export interface AddToCartResult {
  ok: boolean;
  reason?: 'ALREADY_IN_CART' | 'CURRENCY_MISMATCH' | 'UNAVAILABLE';
}

interface CartContextValue {
  items: CartItem[];
  isHydrated: boolean;
  itemCount: number;
  cartCurrency: 'EGP' | 'USD' | null;
  subtotalMinor: number;
  discountMinor: number;
  totalMinor: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: StoreProduct, quantity?: number) => AddToCartResult;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  hasItem: (productId: string) => boolean;
  toCheckoutPayload: () => CheckoutOrderPayload;
  notify: (toast: Omit<ToastMessage, 'id'>) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function parseStoredCart(raw: string | null): { items: CartItem[]; corrupted: boolean } {
  if (!raw) return { items: [], corrupted: false };
  try {
    const parsedJson = JSON.parse(raw);
    const result = storedCartSchema.safeParse(parsedJson);
    if (!result.success) {
      return { items: [], corrupted: true };
    }
    // Enforce single currency in stored cart
    const validItems = result.data;
    if (validItems.length > 0) {
      const baseCurrency = validItems[0].currency;
      const sameCurrency = validItems.every(it => it.currency === baseCurrency);
      if (!sameCurrency) {
        return { items: validItems.filter(it => it.currency === baseCurrency), corrupted: true };
      }
    }
    return { items: validItems, corrupted: false };
  } catch {
    return { items: [], corrupted: true };
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts(prev => [...prev.slice(-2), { ...toast, id }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const { items: loaded, corrupted } = parseStoredCart(
      window.localStorage.getItem(CART_STORAGE_KEY),
    );
    setItems(loaded);
    setIsHydrated(true);

    if (corrupted) {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(loaded));
      notify({
        type: 'warning',
        title: 'تنبيه السلة',
        message: 'تم تنظيف بيانات غير صالحة في السلة تلقائياً.',
      });
    }
  }, [notify]);

  // Persist to localStorage whenever items change (after hydration)
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, isHydrated]);

  // Cross-tab synchronization
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === CART_STORAGE_KEY) {
        const { items: synced } = parseStoredCart(e.newValue);
        setItems(synced);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (product: StoreProduct, quantity = 1): AddToCartResult => {
      const isAvailable =
        product.status === 'PUBLISHED' &&
        (product.maxLicenses === null ||
          product.maxLicenses === undefined ||
          product.salesCount < product.maxLicenses);

      if (!isAvailable) {
        notify({
          type: 'error',
          title: 'غير متاح',
          message: 'هذا المنتج غير متاح للشراء حالياً.',
        });
        return { ok: false, reason: 'UNAVAILABLE' };
      }

      if (items.some(i => i.productId === product.id)) {
        notify({
          type: 'info',
          title: 'موجود في السلة',
          message: `"${product.name}" مضاف بالفعل إلى سلة مشترياتك.`,
        });
        return { ok: false, reason: 'ALREADY_IN_CART' };
      }

      if (items.length > 0 && items[0].currency !== product.currency) {
        notify({
          type: 'warning',
          title: 'تعارض العملات',
          message: `سلتك تحتوي على منتجات بعملة ${items[0].currency}. يرجى إتمام الطلب أو إفراغ السلة قبل إضافة منتج بعملة ${product.currency}.`,
        });
        return { ok: false, reason: 'CURRENCY_MISMATCH' };
      }

      const safeQty =
        product.maxLicenses && product.maxLicenses > 1
          ? Math.min(Math.max(1, quantity), product.maxLicenses - product.salesCount)
          : 1;

      const newItem: CartItem = {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        thumbnail: product.thumbnail ?? null,
        productType: product.productType,
        currency: product.currency,
        quantity: safeQty,
        categoryName: product.category?.name ?? null,
        technologies: Array.isArray(product.technologies) ? product.technologies : [],
        maxLicenses: product.maxLicenses ?? null,
        displayOriginalPriceMinor: product.originalPriceMinor,
        displaySalePriceMinor:
          product.salePriceMinor !== undefined &&
          product.salePriceMinor !== null &&
          getEffectivePriceMinor(product) < product.originalPriceMinor
            ? product.salePriceMinor
            : null,
      };

      setItems(prev => [...prev, newItem]);
      trackStoreFunnelEvent({
        eventType: 'ADD_TO_CART',
        productId: product.id,
        currency: product.currency,
      });
      notify({
        type: 'success',
        title: 'تمت الإضافة للسلة',
        message: `تم إضافة "${product.name}" إلى سلة مشترياتك.`,
      });
      return { ok: true };
    },
    [items, notify],
  );

  const removeItem = useCallback(
    (productId: string) => {
      setItems(prev => prev.filter(item => item.productId !== productId));
      notify({
        type: 'info',
        message: 'تمت إزالة المنتج من السلة.',
      });
    },
    [notify],
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setItems(prev =>
      prev.map(item => {
        if (item.productId !== productId) return item;
        const maxAllowed = item.maxLicenses && item.maxLicenses > 1 ? item.maxLicenses : 1;
        const clamped = Math.min(Math.max(1, Math.floor(quantity)), maxAllowed);
        return { ...item, quantity: clamped };
      }),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    notify({
      type: 'info',
      message: 'تم إفراغ سلة المشتريات.',
    });
  }, [notify]);

  const hasItem = useCallback(
    (productId: string) => items.some(item => item.productId === productId),
    [items],
  );

  const toCheckoutPayload = useCallback(
    (): CheckoutOrderPayload => ({
      items: items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    }),
    [items],
  );

  const totals = useMemo(() => {
    let subtotalMinor = 0;
    let totalMinor = 0;

    for (const item of items) {
      const unitOriginal = item.displayOriginalPriceMinor;
      const unitEffective =
        item.displaySalePriceMinor !== null &&
        item.displaySalePriceMinor !== undefined &&
        item.displaySalePriceMinor < unitOriginal
          ? item.displaySalePriceMinor
          : unitOriginal;

      subtotalMinor += unitOriginal * item.quantity;
      totalMinor += unitEffective * item.quantity;
    }

    return {
      subtotalMinor,
      totalMinor,
      discountMinor: Math.max(0, subtotalMinor - totalMinor),
    };
  }, [items]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const value: CartContextValue = {
    items,
    isHydrated,
    itemCount,
    cartCurrency: items.length > 0 ? items[0].currency : null,
    subtotalMinor: totals.subtotalMinor,
    discountMinor: totals.discountMinor,
    totalMinor: totals.totalMinor,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    hasItem,
    toCheckoutPayload,
    notify,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      {/* Toast Notification Stack */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-4 left-4 z-50 flex flex-col gap-2 max-w-[calc(100vw-2rem)]"
        >
          {toasts.map(t => (
            <Toast
              key={t.id}
              id={t.id}
              type={t.type}
              title={t.title}
              message={t.message}
              onClose={dismissToast}
            />
          ))}
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
