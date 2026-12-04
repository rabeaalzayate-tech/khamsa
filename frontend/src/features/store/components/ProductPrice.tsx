import React from 'react';
import { Badge } from '@/components/ui/Badge';
import {
  formatMinorPrice,
  getEffectivePriceMinor,
  type StoreProduct,
} from '../store.types';
import { cn } from '@/lib/utils/cn';

interface ProductPriceProps {
  product: Pick<
    StoreProduct,
    'currency' | 'originalPriceMinor' | 'salePriceMinor' | 'discountPercent' | 'discountEndsAt'
  >;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ProductPrice({ product, size = 'md', className }: ProductPriceProps) {
  const effectiveMinor = getEffectivePriceMinor(product);
  const hasDiscount = effectiveMinor < product.originalPriceMinor;
  const computedPercent =
    product.discountPercent > 0
      ? product.discountPercent
      : hasDiscount && product.originalPriceMinor > 0
        ? Math.round(
            ((product.originalPriceMinor - effectiveMinor) * 100) /
              product.originalPriceMinor,
          )
        : 0;

  const sizeClasses = {
    sm: 'text-base font-black',
    md: 'text-lg font-black',
    lg: 'text-2xl sm:text-3xl font-black',
  };

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      <span className={cn('text-foreground font-mono', sizeClasses[size])}>
        {effectiveMinor === 0
          ? 'مجاني'
          : formatMinorPrice(effectiveMinor, product.currency)}
      </span>
      {hasDiscount && (
        <>
          <span className="text-xs sm:text-sm text-foreground-muted line-through font-mono">
            {formatMinorPrice(product.originalPriceMinor, product.currency)}
          </span>
          {computedPercent > 0 && (
            <Badge variant="success" size="sm" className="font-mono">
              -{computedPercent}%
            </Badge>
          )}
        </>
      )}
    </div>
  );
}
