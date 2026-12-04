'use client';

import { apiClient } from '@/lib/axios/client';
import type { StoreCurrency } from '../store.types';

const SESSION_KEY = 'fivecode_analytics_sid';

export function getAnalyticsSessionId(): string {
  if (typeof window === 'undefined') return 'ssr-session';
  try {
    let sid = window.sessionStorage.getItem(SESSION_KEY);
    if (!sid || sid.length < 8) {
      const rand =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID().replace(/-/g, '')
          : `${Date.now()}${Math.random().toString(36).slice(2, 12)}`;
      sid = `sid_${rand}`;
      window.sessionStorage.setItem(SESSION_KEY, sid);
    }
    return sid;
  } catch {
    return `sid_${Date.now()}`;
  }
}

export function trackStoreFunnelEvent(params: {
  eventType: 'PRODUCT_VIEW' | 'ADD_TO_CART' | 'CHECKOUT_STARTED';
  productId?: string;
  currency?: StoreCurrency | null;
}) {
  if (typeof window === 'undefined') return;
  const sessionId = getAnalyticsSessionId();
  apiClient
    .post('/public/store/analytics/events', {
      eventType: params.eventType,
      productId: params.productId ?? null,
      sessionId,
      currency: params.currency ?? null,
    })
    .catch(() => {
      // Analytics tracking must never disrupt user UX
    });
}
