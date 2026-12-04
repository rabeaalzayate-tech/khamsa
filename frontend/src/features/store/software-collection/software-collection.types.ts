export type SoftwareCollectionLocale = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export type SoftwareCommercialModel =
  | 'MONTHLY_SAAS'
  | 'ANNUAL_SAAS'
  | 'LIFETIME_SOURCE_CODE';

export type SoftwareLayoutVariant =
  | 'clinical-grid'
  | 'editorial-care'
  | 'athletic-dark'
  | 'corporate-matrix'
  | 'edtech-modular';

export interface SoftwareThemeTokens {
  layoutVariant: SoftwareLayoutVariant;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  heroGlowClass: string;
  badgeClass: string;
  accentTextClass: string;
  accentBorderClass: string;
  accentBgSoftClass: string;
  ctaButtonClass: string;
  cardHoverBorderClass: string;
}

export interface SoftwareProductAssets {
  hero: string;
  thumbnail: string;
  dashboardMockup: string;
  featuresShowcase: string;
  alt: {
    hero: LocalizedText;
    thumbnail: LocalizedText;
    dashboardMockup: LocalizedText;
    featuresShowcase: LocalizedText;
  };
}

export interface SoftwareFeatureItem {
  id: string;
  icon:
    | 'pill'
    | 'calendar-clock'
    | 'scan-barcode'
    | 'truck'
    | 'bell-ring'
    | 'bar-chart'
    | 'shopping-bag'
    | 'activity'
    | 'users'
    | 'stethoscope'
    | 'file-heart'
    | 'receipt'
    | 'clipboard-list'
    | 'layout-dashboard'
    | 'id-card'
    | 'qr-code'
    | 'dumbbell'
    | 'credit-card'
    | 'flame'
    | 'shield-alert'
    | 'clock'
    | 'user-check'
    | 'calendar-days'
    | 'briefcase'
    | 'building'
    | 'graduation-cap'
    | 'book-open'
    | 'award'
    | 'wallet'
    | 'layers';
  title: LocalizedText;
  description: LocalizedText;
}

export interface SoftwareBenefitItem {
  title: LocalizedText;
  description: LocalizedText;
}

export interface SoftwarePricingOption {
  model: SoftwareCommercialModel;
  deliveryType: 'SAAS' | 'SOURCE_CODE';
  badge?: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  priceDisplay: LocalizedText;
  ctaLabel: LocalizedText;
  highlights: LocalizedText[];
  transparencyNote: LocalizedText;
  featured?: boolean;
}

export interface SoftwareFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface SoftwareSeoMetadata {
  title: LocalizedText;
  description: LocalizedText;
  keywords: string[];
}

export interface SoftwareLaunchPricing {
  currency: 'EGP';
  originalAmount: number;
  launchAmount: number;
  discountPercent: number;
}

export interface SoftwareCollectionProduct {
  id: string;
  slug: 'pharmapro' | 'clinicflow' | 'gymmaster' | 'attendpro' | 'tutorpro';
  name: string;
  arabicName: string;
  category: LocalizedText;
  categorySlug: string;
  availabilityStatus: 'CONCEPTUAL_PREVIEW_QUOTE_ONLY';
  launchPricing?: SoftwareLaunchPricing;
  availabilityBadge: LocalizedText;
  tagline: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  heroHeadline: LocalizedText;
  heroSubheadline: LocalizedText;
  previewDisclaimer: LocalizedText;
  theme: SoftwareThemeTokens;
  assets: SoftwareProductAssets;
  highlights: LocalizedText[];
  benefits: SoftwareBenefitItem[];
  features: SoftwareFeatureItem[];
  targetAudience: LocalizedText[];
  requirements: LocalizedText[];
  pricingOptions: SoftwarePricingOption[];
  faq: SoftwareFaqItem[];
  seo: SoftwareSeoMetadata;
}
