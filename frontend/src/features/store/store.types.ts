export type StoreCurrency = 'EGP' | 'USD';

export type StoreProductType =
  | 'FRONTEND_SOURCE'
  | 'BACKEND_SOURCE'
  | 'FULL_STACK'
  | 'UI_TEMPLATE'
  | 'SCRIPT'
  | 'STARTER_KIT'
  | 'GRADUATION_PROJECT'
  | 'DIGITAL_DOCUMENT'
  | 'OTHER'
  | 'DIGITAL_ASSET'
  | 'SOFTWARE_SYSTEM'
  | 'SOURCE_CODE'
  | 'VIDEO_TEMPLATE'
  | 'GRAPHIC_ASSET'
  | 'MOBILE_APPLICATION'
  | 'SAAS_STARTER_KIT'
  | 'DIGITAL_SERVICE'
  | 'CUSTOM_SOFTWARE';

export type StoreDeliveryType =
  | 'INSTANT_DOWNLOAD'
  | 'LICENSE_ACTIVATION'
  | 'INSTALLATION_SERVICE'
  | 'MANUAL_DELIVERY'
  | 'CUSTOM_QUOTE';

export type StoreLicenseType =
  | 'SINGLE_USER'
  | 'SINGLE_DEVICE'
  | 'SINGLE_DOMAIN'
  | 'MULTI_DEVICE'
  | 'MULTI_DOMAIN'
  | 'COMMERCIAL'
  | 'DEVELOPER'
  | 'UNLIMITED';

export type StoreLicenseStatus = 'ACTIVE' | 'EXPIRED' | 'REVOKED' | 'SUSPENDED';

export type StoreInstallationStatus =
  | 'NOT_REQUIRED'
  | 'PENDING'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED';

export type StoreUpdatePolicy =
  | 'FREE_LIFETIME'
  | 'FREE_FOR_DURATION'
  | 'PAID_UPGRADE'
  | 'NONE';

export type StoreQuoteStatus =
  | 'PENDING'
  | 'REVIEWED'
  | 'QUOTED'
  | 'ACCEPTED'
  | 'REJECTED'
  | 'CONVERTED';

export interface StoreProductMetadata {
  supportedPlatforms?: string[];
  fileFormat?: string | null;
  fileSize?: string | null;
  compatibleSoftware?: string[];
  estimatedDeliveryTime?: string | null;
  deliverables?: string[];
  requiredCustomerInfo?: string[];
  customizationAvailable?: boolean;
}

export type StoreProductStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED' | 'OUT_OF_STOCK';

export interface StoreCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  parentId?: string | null;
  isActive: boolean;
  sortOrder: number;
  _count?: {
    products: number;
  };
}

export interface StoreProductFaqItem {
  question: string;
  answer: string;
}

export interface StoreProductChangelogItem {
  version: string;
  date: string;
  changes: string[];
}

export interface StoreProductSeo {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
}

export interface StoreProduct {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  tags: string[];
  productType: StoreProductType;
  technologies: string[];
  programmingLanguage?: string | null;
  framework?: string | null;
  difficultyLevel?: string | null;
  version: string;
  thumbnail?: string | null;
  gallery: string[];
  demoUrl?: string | null;
  videoUrl?: string | null;
  currency: StoreCurrency;
  originalPriceMinor: number;
  salePriceMinor?: number | null;
  discountPercent: number;
  discountEndsAt?: string | null;
  features: string[];
  requirements: string[];
  includedFiles: string[];
  installGuide?: string | null;
  documentation?: string | null;
  changelog?: StoreProductChangelogItem[] | null;
  faq?: StoreProductFaqItem[] | null;
  digitalFilesCount?: number;
  status: StoreProductStatus;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  maxLicenses?: number | null;
  deliveryType?: StoreDeliveryType;
  supportedDeliveryTypes?: StoreDeliveryType[] | null;
  licenseType?: StoreLicenseType | null;
  maxActivations?: number;
  licenseDurationDays?: number | null;
  installationRequired?: boolean;
  installationStatusDefault?: StoreInstallationStatus;
  supportDurationDays?: number | null;
  updatePolicy?: StoreUpdatePolicy;
  documentationUrl?: string | null;
  productMetadata?: StoreProductMetadata | null;
  salesCount: number;
  seo?: StoreProductSeo | null;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface StorePublicSettings {
  storeName: string;
  storeDescription?: string | null;
  whatsappNumber: string;
  defaultCurrency: StoreCurrency;
  supportedCurrencies: StoreCurrency[];
  supportInfo?: string | null;
  isStoreAvailable: boolean;
}

export type StoreSortOption =
  | 'newest'
  | 'oldest'
  | 'price_asc'
  | 'price_desc'
  | 'best_selling';

export interface StoreProductsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  categorySlug?: string;
  productType?: StoreProductType;
  currency?: StoreCurrency;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  minPriceMinor?: number;
  maxPriceMinor?: number;
  sort?: StoreSortOption;
}

export const PRODUCT_TYPE_LABELS: Record<StoreProductType, string> = {
  FRONTEND_SOURCE: 'كود Frontend',
  BACKEND_SOURCE: 'كود Backend',
  FULL_STACK: 'مشروع Full Stack',
  UI_TEMPLATE: 'قالب واجهات UI',
  SCRIPT: 'سكربت وأداة',
  STARTER_KIT: 'Starter Kit',
  GRADUATION_PROJECT: 'مشروع تخرج',
  DIGITAL_DOCUMENT: 'دليل وملف رقمي',
  OTHER: 'منتج رقمي',
  DIGITAL_ASSET: 'أصل رقمي',
  SOFTWARE_SYSTEM: 'نظام برمجي متكامل',
  SOURCE_CODE: 'كود مصدري',
  VIDEO_TEMPLATE: 'قالب مونتاج وفيديو',
  GRAPHIC_ASSET: 'تصميم وجرافيك',
  MOBILE_APPLICATION: 'تطبيق موبايل',
  SAAS_STARTER_KIT: 'SaaS Starter Kit',
  DIGITAL_SERVICE: 'خدمة رقمية وتنصيب',
  CUSTOM_SOFTWARE: 'برمجة مخصصة',
};

export const DELIVERY_TYPE_LABELS: Record<StoreDeliveryType, string> = {
  INSTANT_DOWNLOAD: 'تحميل فوري بعد الدفع',
  LICENSE_ACTIVATION: 'ترخيص برمجي + مفتاح تفعيل',
  INSTALLATION_SERVICE: 'تنصيب وتجهيز بواسطة الفريق',
  MANUAL_DELIVERY: 'تسليم يدوي عبر الدعم',
  CUSTOM_QUOTE: 'طلب عرض سعر مخصص',
};

export const LICENSE_TYPE_LABELS: Record<StoreLicenseType, string> = {
  SINGLE_USER: 'مستخدم واحد',
  SINGLE_DEVICE: 'جهاز واحد',
  SINGLE_DOMAIN: 'نطاق (Domain) واحد',
  MULTI_DEVICE: 'متعدد الأجهزة',
  MULTI_DOMAIN: 'متعدد النطاقات',
  COMMERCIAL: 'ترخيص تجاري',
  DEVELOPER: 'ترخيص مطورين',
  UNLIMITED: 'ترخيص غير محدود',
};

export const LICENSE_STATUS_LABELS: Record<StoreLicenseStatus, string> = {
  ACTIVE: 'نشط',
  EXPIRED: 'منتهي',
  REVOKED: 'ملغي',
  SUSPENDED: 'موقوف',
};

export const INSTALLATION_STATUS_LABELS: Record<StoreInstallationStatus, string> = {
  NOT_REQUIRED: 'لا يتطلب تنصيب',
  PENDING: 'بانتظار التنصيب',
  IN_PROGRESS: 'جاري التنصيب',
  COMPLETED: 'تم التنصيب',
  CANCELLED: 'ملغي',
};

export const UPDATE_POLICY_LABELS: Record<StoreUpdatePolicy, string> = {
  FREE_LIFETIME: 'تحديثات مجانية مدى الحياة',
  FREE_FOR_DURATION: 'تحديثات مجانية خلال فترة الدعم',
  PAID_UPGRADE: 'تحديثات مدفوعة',
  NONE: 'بدون تحديثات',
};

export interface CustomerSoftwareLicense {
  id: string;
  orderId: string;
  productId: string;
  licenseKeyLast4: string;
  licenseType: StoreLicenseType;
  status: StoreLicenseStatus;
  effectiveStatus: StoreLicenseStatus;
  maxActivations: number;
  currentActivations: number;
  issuedAt: string;
  startsAt: string;
  expiresAt?: string | null;
  revokedAt?: string | null;
  order: { orderNumber: string; paymentStatus: string };
  product: {
    id: string;
    name: string;
    slug: string;
    version: string;
    documentationUrl?: string | null;
    updatePolicy: StoreUpdatePolicy;
    supportDurationDays?: number | null;
  };
  activations: Array<{
    id: string;
    activationLabel?: string | null;
    activationType: string;
    activatedAt: string;
    lastValidatedAt: string;
  }>;
  latestVersion?: {
    version: string;
    releaseDate: string;
    isPaidUpdate: boolean;
    updateEligible: boolean;
  } | null;
}

export interface PublicProductVersion {
  id: string;
  productId: string;
  version: string;
  releaseDate: string;
  releaseNotes?: string | null;
  changelog: string[];
  minimumRequirements?: string[] | null;
  isPaidUpdate: boolean;
  filesCount: number;
}

export function formatMinorPrice(minor: number, currency: StoreCurrency): string {
  const major = minor / 100;
  if (currency === 'USD') {
    return `$${major.toLocaleString('en-US', {
      minimumFractionDigits: major % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `${major.toLocaleString('ar-EG', {
    minimumFractionDigits: major % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })} ج.م`;
}

export function getEffectivePriceMinor(product: Pick<StoreProduct, 'originalPriceMinor' | 'salePriceMinor' | 'discountEndsAt'>): number {
  const hasActiveSale =
    product.salePriceMinor !== null &&
    product.salePriceMinor !== undefined &&
    product.salePriceMinor < product.originalPriceMinor &&
    (!product.discountEndsAt || new Date(product.discountEndsAt) > new Date());

  return hasActiveSale ? product.salePriceMinor! : product.originalPriceMinor;
}
