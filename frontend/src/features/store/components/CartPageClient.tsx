'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import {
  ShoppingCart,
  Trash2,
  ArrowRight,
  Code2,
  AlertTriangle,
  RefreshCw,
  ShieldCheck,
  Minus,
  Plus,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { storeApi } from '@/lib/api/store.api';
import { useCart } from '../cart/CartContext';
import { formatMinorPrice, PRODUCT_TYPE_LABELS } from '../store.types';

export function CartPageClient() {
  const {
    items,
    isHydrated,
    itemCount,
    cartCurrency,
    subtotalMinor,
    discountMinor,
    totalMinor,
    removeItem,
    updateQuantity,
    clearCart,
    toCheckoutPayload,
  } = useCart();

  const payload = toCheckoutPayload();

  // Live backend verification of prices, availability, and totals
  const {
    data: validatedSummary,
    isFetching: isValidating,
    isError: validationError,
    error: validationErrorObj,
    refetch: revalidateCart,
  } = useQuery({
    queryKey: ['store', 'cart-validate', payload.items],
    queryFn: async () => {
      const res = await storeApi.validateOrderItems(payload);
      return res.data;
    },
    enabled: isHydrated && items.length > 0,
    retry: false,
    staleTime: 30 * 1000,
  });

  if (!isHydrated) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-20 w-full rounded-2xl" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            <Skeleton className="h-32 w-full rounded-2xl" />
            <Skeleton className="h-32 w-full rounded-2xl" />
          </div>
          <div className="lg:col-span-4">
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-border bg-card p-10 sm:p-16 text-center space-y-5 max-w-2xl mx-auto">
        <div className="h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mx-auto">
          <ShoppingCart className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-foreground">سلتك لسه فاضية!</h2>
          <p className="text-sm text-foreground-muted max-w-md mx-auto leading-relaxed">
            اكتشف المشاريع البرمجية الجاهزة واختر المنتجات اللي تناسبك.
          </p>
        </div>
        <div className="pt-2">
          <Link href="/FiveStore">
            <Button size="lg" className="font-black">
              اكتشف المشاريع
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const activeCurrency = validatedSummary?.currency ?? cartCurrency ?? 'EGP';
  const displaySubtotal = validatedSummary?.subtotalMinor ?? subtotalMinor;
  const displayDiscount = validatedSummary?.discountMinor ?? discountMinor;
  const displayTotal = validatedSummary?.totalMinor ?? totalMinor;

  const backendValidationMessage =
    validationErrorObj instanceof Error
      ? validationErrorObj.message
      : 'تعذر التحقق من بعض المنتجات في السلة. قد يكون أحد المنتجات غير متاح حالياً.';

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <Badge variant="primary" size="md" className="font-mono">
            {itemCount} منتج
          </Badge>
          {isValidating && (
            <span className="text-xs text-foreground-muted flex items-center gap-1.5">
              <RefreshCw className="h-3.5 w-3.5 animate-spin text-primary" />
              <span>جارٍ تحديث الأسعار من الخادم...</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/FiveStore/products">
            <Button variant="outline" size="sm" className="gap-1.5 text-xs font-bold">
              <ArrowRight className="h-3.5 w-3.5" />
              <span>متابعة التسوق</span>
            </Button>
          </Link>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearCart}
            className="gap-1.5 text-xs font-bold text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>إفراغ السلة</span>
          </Button>
        </div>
      </div>

      {/* Validation Alert */}
      {validationError && (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 text-xs text-foreground">
            <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">تنبيه التحقق من السلة</p>
              <p className="text-foreground-secondary">{backendValidationMessage}</p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => revalidateCart()}
            className="gap-1.5 text-xs shrink-0"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>إعادة التحقق</span>
          </Button>
        </div>
      )}

      {/* Cart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Items List */}
        <div className="lg:col-span-8 space-y-4">
          {items.map(item => {
            const validatedItem = validatedSummary?.items.find(
              v => v.productId === item.productId,
            );
            const unitOriginal = item.displayOriginalPriceMinor;
            const unitEffective =
              validatedItem?.unitPriceMinor ??
              (item.displaySalePriceMinor !== null &&
              item.displaySalePriceMinor !== undefined &&
              item.displaySalePriceMinor < unitOriginal
                ? item.displaySalePriceMinor
                : unitOriginal);

            const hasDiscount = unitEffective < unitOriginal;
            const discountPercent =
              hasDiscount && unitOriginal > 0
                ? Math.round(((unitOriginal - unitEffective) * 100) / unitOriginal)
                : 0;

            const supportsMultipleQty =
              item.maxLicenses !== null &&
              item.maxLicenses !== undefined &&
              item.maxLicenses > 1;

            return (
              <article
                key={item.productId}
                className="rounded-2xl border border-border bg-card p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
              >
                <Link
                  href={`/FiveStore/products/${encodeURIComponent(item.slug)}`}
                  className="relative h-24 w-full sm:w-32 shrink-0 rounded-xl overflow-hidden bg-surface border border-border block"
                >
                  {item.thumbnail ? (
                    <Image
                      src={item.thumbnail}
                      alt={item.name}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-primary/60">
                      <Code2 className="h-7 w-7" />
                    </div>
                  )}
                </Link>

                <div className="flex-1 min-w-0 space-y-2 w-full">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.categoryName && (
                      <span className="text-[11px] font-bold text-primary">
                        {item.categoryName}
                      </span>
                    )}
                    <Badge variant="secondary" size="sm">
                      {PRODUCT_TYPE_LABELS[item.productType] ?? item.productType}
                    </Badge>
                  </div>

                  <Link
                    href={`/FiveStore/products/${encodeURIComponent(item.slug)}`}
                    className="block text-base font-black text-foreground hover:text-primary transition-colors truncate"
                  >
                    {item.name}
                  </Link>

                  {item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.slice(0, 4).map(tech => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-surface border border-border text-[10px] font-mono text-foreground-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-black font-mono text-foreground">
                        {formatMinorPrice(
                          unitEffective * item.quantity,
                          activeCurrency,
                        )}
                      </span>
                      {hasDiscount && (
                        <>
                          <span className="text-xs font-mono text-foreground-muted line-through">
                            {formatMinorPrice(
                              unitOriginal * item.quantity,
                              activeCurrency,
                            )}
                          </span>
                          {discountPercent > 0 && (
                            <Badge variant="success" size="sm" className="font-mono">
                              -{discountPercent}%
                            </Badge>
                          )}
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {supportsMultipleQty && (
                        <div className="flex items-center rounded-xl border border-border bg-surface">
                          <button
                            type="button"
                            aria-label="تقليل الكمية"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            className="p-2 text-foreground-secondary hover:text-foreground disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-mono font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="زيادة الكمية"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1)
                            }
                            className="p-2 text-foreground-secondary hover:text-foreground"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}

                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.productId)}
                        aria-label={`حذف ${item.name}`}
                        className="text-destructive hover:bg-destructive/10 px-2.5"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Order Summary */}
        <aside className="lg:col-span-4 rounded-2xl border border-border bg-card p-6 space-y-5 sticky top-24 shadow-card">
          <h2 className="text-lg font-black text-foreground border-b border-border pb-3">
            ملخص الطلب
          </h2>

          <dl className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-foreground-muted">المجموع الفرعي</dt>
              <dd className="font-mono font-bold text-foreground">
                {formatMinorPrice(displaySubtotal, activeCurrency)}
              </dd>
            </div>

            {displayDiscount > 0 && (
              <div className="flex items-center justify-between text-emerald-400">
                <dt>الخصم</dt>
                <dd className="font-mono font-bold">
                  -{formatMinorPrice(displayDiscount, activeCurrency)}
                </dd>
              </div>
            )}

            <div className="flex items-center justify-between">
              <dt className="text-foreground-muted">العملة</dt>
              <dd className="font-mono font-bold text-foreground">{activeCurrency}</dd>
            </div>

            <div className="pt-3 border-t border-border flex items-center justify-between text-base">
              <dt className="font-black text-foreground">الإجمالي النهائي</dt>
              <dd className="text-xl font-black font-mono text-primary">
                {formatMinorPrice(displayTotal, activeCurrency)}
              </dd>
            </div>
          </dl>

          <div className="space-y-2.5 pt-2">
            <Link href="/FiveStore/checkout" className="block w-full">
              <Button
                type="button"
                disabled={isValidating || validationError}
                className="w-full font-black"
              >
                المتابعة لإتمام الطلب
              </Button>
            </Link>
            <p className="text-[11px] text-foreground-muted text-center flex items-center justify-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>دفع آمن وتأكيد مباشر عبر واتساب</span>
            </p>
          </div>

          <div className="rounded-xl bg-surface p-3 border border-border/70 flex items-start gap-2.5 text-[11px] text-foreground-secondary leading-relaxed">
            <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>
              يتم التحقق من جميع الأسعار والتوافر تلقائياً من السيرفر قبل إنشاء الطلب.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
