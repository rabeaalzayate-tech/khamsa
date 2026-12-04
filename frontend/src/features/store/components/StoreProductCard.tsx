'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Code2, Sparkles, ArrowLeft, Layers, ShoppingCart, Check } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProductPrice } from './ProductPrice';
import { useCart } from '../cart/CartContext';
import { PRODUCT_TYPE_LABELS, type StoreProduct } from '../store.types';

interface StoreProductCardProps {
  product: StoreProduct;
}

export function StoreProductCard({ product }: StoreProductCardProps) {
  const { addItem, hasItem, isHydrated, openDrawer } = useCart();
  const inCart = isHydrated && hasItem(product.id);
  const productUrl = `/FiveStore/products/${encodeURIComponent(product.slug)}`;
  const visibleTechs = Array.isArray(product.technologies)
    ? product.technologies.slice(0, 4)
    : [];
  const extraTechCount = Array.isArray(product.technologies)
    ? Math.max(0, product.technologies.length - 4)
    : 0;

  const handleAddToCart = () => {
    if (inCart) {
      openDrawer();
      return;
    }
    const res = addItem(product, 1);
    if (res.ok) {
      openDrawer();
    }
  };

  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden transition-all duration-normal hover:border-primary/50 hover:shadow-card">
      {/* Thumbnail */}
      <Link
        href={productUrl}
        className="relative aspect-[16/10] w-full bg-surface overflow-hidden block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {product.thumbnail ? (
          <Image
            src={product.thumbnail}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-smooth group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center bg-gradient-to-br from-surface via-surface-elevated to-background text-foreground-muted gap-2">
            <Code2 className="h-10 w-10 text-primary/60" />
            <span className="text-[11px] font-mono">FiveCode Store</span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2 pointer-events-none">
          <Badge variant="secondary" size="sm" className="backdrop-blur-md bg-background/85">
            <Layers className="h-3 w-3 text-primary" />
            <span>{PRODUCT_TYPE_LABELS[product.productType] ?? product.productType}</span>
          </Badge>

          {product.isFeatured && (
            <Badge variant="gold" size="sm" className="backdrop-blur-md bg-background/85">
              <Sparkles className="h-3 w-3" />
              <span>مميز</span>
            </Badge>
          )}
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2.5">
          {product.category && (
            <Link
              href={`/FiveStore/category/${encodeURIComponent(product.category.slug)}`}
              className="inline-block text-[11px] font-bold text-primary hover:underline"
            >
              {product.category.name}
            </Link>
          )}

          <Link href={productUrl} className="block">
            <h3 className="text-base sm:text-lg font-black text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-foreground-muted line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {visibleTechs.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {visibleTechs.map(tech => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-surface border border-border text-[10px] font-mono text-foreground-secondary"
                >
                  {tech}
                </span>
              ))}
              {extraTechCount > 0 && (
                <span className="px-2 py-0.5 rounded-md bg-surface border border-border text-[10px] font-mono text-foreground-muted">
                  +{extraTechCount}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-border/70 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <ProductPrice product={product} size="sm" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              size="sm"
              variant={inCart ? 'secondary' : 'primary'}
              onClick={handleAddToCart}
              className="gap-1.5 text-xs font-bold w-full"
            >
              {inCart ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>في السلة</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-3.5 w-3.5" />
                  <span>أضف للسلة</span>
                </>
              )}
            </Button>

            <Link href={productUrl} className="w-full">
              <Button size="sm" variant="outline" className="gap-1.5 text-xs font-bold w-full">
                <span>التفاصيل</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
