import { z } from 'zod';
import {
  StoreCurrency,
  StoreDeliveryType,
  StoreInstallationStatus,
  StoreLicenseType,
  StoreProductStatus,
  StoreProductType,
  StoreUpdatePolicy,
} from '../store.types';

const productMetadataSchema = z
  .object({
    supportedPlatforms: z.array(z.string().trim().min(1).max(60)).max(20).optional(),
    fileFormat: z.string().trim().max(80).optional().nullable(),
    fileSize: z.string().trim().max(50).optional().nullable(),
    compatibleSoftware: z.array(z.string().trim().min(1).max(80)).max(20).optional(),
    estimatedDeliveryTime: z.string().trim().max(100).optional().nullable(),
    deliverables: z.array(z.string().trim().min(1).max(200)).max(30).optional(),
    requiredCustomerInfo: z.array(z.string().trim().min(1).max(200)).max(20).optional(),
    customizationAvailable: z.boolean().optional(),
  })
  .strict()
  .optional()
  .nullable();

const faqItemSchema = z.object({
  question: z.string().trim().min(2).max(500),
  answer: z.string().trim().min(2).max(3000),
});

const changelogItemSchema = z.object({
  version: z.string().trim().min(1).max(50),
  date: z.string().trim().min(4).max(50),
  changes: z.array(z.string().trim().min(1)).min(1),
});

export const createProductSchema = z
  .object({
    name: z.string().trim().min(2).max(255),
    slug: z.string().trim().min(2).max(255).optional(),
    shortDescription: z.string().trim().min(10).max(1000),
    description: z.string().trim().min(20),
    categoryId: z.string().uuid(),
    tags: z.array(z.string().trim().min(1).max(50)).optional().default([]),
    productType: z.nativeEnum(StoreProductType).optional().default(StoreProductType.FULL_STACK),
    technologies: z.array(z.string().trim().min(1).max(60)).optional().default([]),
    programmingLanguage: z.string().trim().max(100).optional().nullable(),
    framework: z.string().trim().max(100).optional().nullable(),
    difficultyLevel: z.string().trim().max(50).optional().nullable(),
    version: z.string().trim().min(1).max(50).optional().default('1.0.0'),
    thumbnail: z.string().trim().url().optional().nullable().or(z.literal('')),
    gallery: z.array(z.string().trim().url()).optional().default([]),
    demoUrl: z.string().trim().url().optional().nullable().or(z.literal('')),
    videoUrl: z.string().trim().url().optional().nullable().or(z.literal('')),
    currency: z.nativeEnum(StoreCurrency).optional().default(StoreCurrency.EGP),
    originalPriceMinor: z.coerce.number().int().nonnegative(),
    salePriceMinor: z.coerce.number().int().nonnegative().optional().nullable(),
    discountEndsAt: z.string().datetime().optional().nullable(),
    features: z.array(z.string().trim().min(1)).optional().default([]),
    requirements: z.array(z.string().trim().min(1)).optional().default([]),
    includedFiles: z.array(z.string().trim().min(1)).optional().default([]),
    installGuide: z.string().optional().nullable(),
    documentation: z.string().optional().nullable(),
    changelog: z.array(changelogItemSchema).optional().nullable(),
    faq: z.array(faqItemSchema).optional().nullable(),
    status: z.nativeEnum(StoreProductStatus).optional().default(StoreProductStatus.DRAFT),
    isFeatured: z.boolean().optional().default(false),
    isBestSeller: z.boolean().optional().default(false),
    isNewArrival: z.boolean().optional().default(false),
    maxLicenses: z.coerce.number().int().positive().optional().nullable(),
    deliveryType: z
      .nativeEnum(StoreDeliveryType)
      .optional()
      .default(StoreDeliveryType.INSTANT_DOWNLOAD),
    supportedDeliveryTypes: z
      .array(z.nativeEnum(StoreDeliveryType))
      .max(5)
      .optional()
      .nullable(),
    licenseType: z.nativeEnum(StoreLicenseType).optional().nullable(),
    maxActivations: z.coerce.number().int().min(1).max(10000).optional().default(1),
    licenseDurationDays: z.coerce.number().int().min(1).max(36500).optional().nullable(),
    installationRequired: z.boolean().optional().default(false),
    installationStatusDefault: z
      .nativeEnum(StoreInstallationStatus)
      .optional()
      .default(StoreInstallationStatus.NOT_REQUIRED),
    supportDurationDays: z.coerce.number().int().min(0).max(3650).optional().nullable(),
    updatePolicy: z
      .nativeEnum(StoreUpdatePolicy)
      .optional()
      .default(StoreUpdatePolicy.FREE_LIFETIME),
    documentationUrl: z.string().trim().url().optional().nullable().or(z.literal('')),
    productMetadata: productMetadataSchema,
    seo: z
      .object({
        metaTitle: z.string().trim().max(160).optional(),
        metaDescription: z.string().trim().max(320).optional(),
        keywords: z.array(z.string().trim()).optional(),
      })
      .optional()
      .nullable(),
  })
  .refine(
    data =>
      data.salePriceMinor === undefined ||
      data.salePriceMinor === null ||
      data.salePriceMinor <= data.originalPriceMinor,
    {
      message: 'Sale price cannot exceed original price',
      path: ['salePriceMinor'],
    },
  );

export const updateProductSchema = z
  .object({
    name: z.string().trim().min(2).max(255).optional(),
    slug: z.string().trim().min(2).max(255).optional(),
    shortDescription: z.string().trim().min(10).max(1000).optional(),
    description: z.string().trim().min(20).optional(),
    categoryId: z.string().uuid().optional(),
    tags: z.array(z.string().trim().min(1).max(50)).optional(),
    productType: z.nativeEnum(StoreProductType).optional(),
    technologies: z.array(z.string().trim().min(1).max(60)).optional(),
    programmingLanguage: z.string().trim().max(100).optional().nullable(),
    framework: z.string().trim().max(100).optional().nullable(),
    difficultyLevel: z.string().trim().max(50).optional().nullable(),
    version: z.string().trim().min(1).max(50).optional(),
    thumbnail: z.string().trim().url().optional().nullable().or(z.literal('')),
    gallery: z.array(z.string().trim().url()).optional(),
    demoUrl: z.string().trim().url().optional().nullable().or(z.literal('')),
    videoUrl: z.string().trim().url().optional().nullable().or(z.literal('')),
    currency: z.nativeEnum(StoreCurrency).optional(),
    originalPriceMinor: z.coerce.number().int().nonnegative().optional(),
    salePriceMinor: z.coerce.number().int().nonnegative().optional().nullable(),
    discountEndsAt: z.string().datetime().optional().nullable(),
    features: z.array(z.string().trim().min(1)).optional(),
    requirements: z.array(z.string().trim().min(1)).optional(),
    includedFiles: z.array(z.string().trim().min(1)).optional(),
    installGuide: z.string().optional().nullable(),
    documentation: z.string().optional().nullable(),
    changelog: z.array(changelogItemSchema).optional().nullable(),
    faq: z.array(faqItemSchema).optional().nullable(),
    status: z.nativeEnum(StoreProductStatus).optional(),
    isFeatured: z.boolean().optional(),
    isBestSeller: z.boolean().optional(),
    isNewArrival: z.boolean().optional(),
    maxLicenses: z.coerce.number().int().positive().optional().nullable(),
    deliveryType: z.nativeEnum(StoreDeliveryType).optional(),
    supportedDeliveryTypes: z
      .array(z.nativeEnum(StoreDeliveryType))
      .max(5)
      .optional()
      .nullable(),
    licenseType: z.nativeEnum(StoreLicenseType).optional().nullable(),
    maxActivations: z.coerce.number().int().min(1).max(10000).optional(),
    licenseDurationDays: z.coerce.number().int().min(1).max(36500).optional().nullable(),
    installationRequired: z.boolean().optional(),
    installationStatusDefault: z.nativeEnum(StoreInstallationStatus).optional(),
    supportDurationDays: z.coerce.number().int().min(0).max(3650).optional().nullable(),
    updatePolicy: z.nativeEnum(StoreUpdatePolicy).optional(),
    documentationUrl: z.string().trim().url().optional().nullable().or(z.literal('')),
    productMetadata: productMetadataSchema,
    seo: z
      .object({
        metaTitle: z.string().trim().max(160).optional(),
        metaDescription: z.string().trim().max(320).optional(),
        keywords: z.array(z.string().trim()).optional(),
      })
      .optional()
      .nullable(),
  });

export const listProductsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(50).optional().default(12),
  search: z.string().trim().max(120).optional(),
  categoryId: z.string().uuid().optional(),
  categorySlug: z.string().trim().max(180).optional(),
  productType: z.nativeEnum(StoreProductType).optional(),
  currency: z.nativeEnum(StoreCurrency).optional(),
  status: z.nativeEnum(StoreProductStatus).optional(),
  isFeatured: z
    .enum(['true', 'false'])
    .optional()
    .transform(v => (v === undefined ? undefined : v === 'true')),
  isBestSeller: z
    .enum(['true', 'false'])
    .optional()
    .transform(v => (v === undefined ? undefined : v === 'true')),
  minPriceMinor: z.coerce.number().int().nonnegative().optional(),
  maxPriceMinor: z.coerce.number().int().nonnegative().optional(),
  sort: z
    .enum(['newest', 'oldest', 'price_asc', 'price_desc', 'best_selling'])
    .optional()
    .default('newest'),
});

export const bulkProductsSchema = z.object({
  ids: z.array(z.string().uuid()).min(1).max(100),
  action: z.enum(['publish', 'unpublish', 'archive', 'feature', 'unfeature']),
});

export type CreateProductDto = z.infer<typeof createProductSchema>;
export type UpdateProductDto = z.infer<typeof updateProductSchema>;
export type ListProductsQueryDto = z.infer<typeof listProductsQuerySchema>;
export type BulkProductsDto = z.infer<typeof bulkProductsSchema>;
