export type StoreConversionEventName =
  | 'view_software_product'
  | 'click_whatsapp'
  | 'open_quote_modal'
  | 'submit_quote_request';

export interface StoreConversionEventParams {
  product_slug: string;
  product_name: string;
  product_category?: string;
  commercial_model?: 'MONTHLY_SAAS' | 'ANNUAL_SAAS' | 'LIFETIME_SOURCE_CODE';
  source_location?: string;
  locale?: 'ar' | 'en';
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fires PII-free store conversion events to GTM dataLayer (and GA4 gtag when available).
 * Never accepts or forwards personal data (names, emails, phones, or message content).
 */
export function trackStoreEvent(
  eventName: StoreConversionEventName,
  params: StoreConversionEventParams,
): void {
  if (typeof window === 'undefined') return;

  const safePayload: Record<string, string> = {
    product_slug: params.product_slug,
    product_name: params.product_name,
    store_section: 'fivecode_software_collection',
  };

  if (params.product_category) {
    safePayload.product_category = params.product_category;
  }
  if (params.commercial_model) {
    safePayload.commercial_model = params.commercial_model;
  }
  if (params.source_location) {
    safePayload.source_location = params.source_location;
  }
  if (params.locale) {
    safePayload.locale = params.locale;
  }

  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...safePayload,
    });

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, safePayload);
    }
  } catch {
    // Analytics must never interrupt storefront user interactions
  }
}
