'use client';

import { useEffect } from 'react';
import { trackStoreFunnelEvent } from '../analytics/funnel-tracker';
import type { StoreCurrency } from '../store.types';

export function ProductViewTracker({
  productId,
  currency,
}: {
  productId: string;
  currency: StoreCurrency;
}) {
  useEffect(() => {
    trackStoreFunnelEvent({
      eventType: 'PRODUCT_VIEW',
      productId,
      currency,
    });
  }, [productId, currency]);

  return null;
}
