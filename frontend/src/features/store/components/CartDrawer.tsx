'use client';

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, X, Trash2, ArrowLeft, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCart } from '../cart/CartContext';
import { formatMinorPrice } from '../store.types';

export function CartDrawer() {
  const {
    items,
    isHydrated,
    itemCount,
    cartCurrency,
    totalMinor,
    isDrawerOpen,
    closeDrawer,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isHydrated || !isDrawerOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9998] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="سلة المشتريات"
      dir="rtl"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-background border-r border-border h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="h-5 w-5 text-primary" />
            <h2 className="text-base font-black text-foreground">سلة مشترياتك</h2>
            <span className="px-2 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-mono font-bold">
              {itemCount}
            </span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="إغلاق السلة"
            className="p-2 rounded-xl text-foreground-muted hover:text-foreground hover:bg-surface-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <div className="h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                <ShoppingCart className="h-7 w-7" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-black text-foreground">سلتك لسه فاضية!</p>
                <p className="text-xs text-foreground-muted">
                  اكتشف المشاريع البرمجية الجاهزة واختر المنتجات اللي تناسبك.
                </p>
              </div>
              <Link href="/FiveStore" onClick={closeDrawer}>
                <Button size="sm" className="font-bold">
                  اكتشف المشاريع
                </Button>
              </Link>
            </div>
          ) : (
            items.map(item => {
              const unitPrice =
                item.displaySalePriceMinor !== null &&
                item.displaySalePriceMinor !== undefined &&
                item.displaySalePriceMinor < item.displayOriginalPriceMinor
                  ? item.displaySalePriceMinor
                  : item.displayOriginalPriceMinor;

              return (
                <div
                  key={item.productId}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3"
                >
                  <div className="relative h-16 w-20 shrink-0 rounded-xl overflow-hidden bg-surface border border-border">
                    {item.thumbnail ? (
                      <Image
                        src={item.thumbnail}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-primary/60">
                        <Code2 className="h-5 w-5" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <Link
                      href={`/FiveStore/products/${encodeURIComponent(item.slug)}`}
                      onClick={closeDrawer}
                      className="block text-xs font-black text-foreground hover:text-primary truncate"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs font-mono font-bold text-primary">
                      {formatMinorPrice(unitPrice * item.quantity, item.currency)}
                    </p>
                    {item.quantity > 1 && (
                      <p className="text-[10px] text-foreground-muted font-mono">
                        الكمية: {item.quantity}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    aria-label={`إزالة ${item.name} من السلة`}
                    className="p-2 rounded-xl text-foreground-muted hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && cartCurrency && (
          <div className="border-t border-border p-5 space-y-4 bg-surface/60">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground-secondary">
                الإجمالي التقديري
              </span>
              <span className="text-lg font-black font-mono text-foreground">
                {formatMinorPrice(totalMinor, cartCurrency)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link href="/FiveStore/cart" onClick={closeDrawer} className="w-full">
                <Button className="w-full gap-1.5 font-black text-xs">
                  <span>عرض السلة</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Button>
              </Link>
              <Button
                type="button"
                variant="outline"
                onClick={closeDrawer}
                className="w-full font-bold text-xs"
              >
                متابعة التسوق
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
