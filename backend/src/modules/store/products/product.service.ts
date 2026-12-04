import { Prisma } from '@prisma/client';
import { prisma } from '../../../config/prisma.config';
import { ApiError } from '../../../utils/api-error';
import { UserRole } from '../../../types/common.types';
import { createPaginatedResult, getPaginationOptions } from '../../../utils/pagination';
import { getUniqueStoreSlug } from '../store-slug.util';
import {
  StoreDeliveryType,
  StoreInstallationStatus,
  StoreProductStatus,
  StoreUpdatePolicy,
} from '../store.types';
import {
  CreateProductDto,
  ListProductsQueryDto,
  UpdateProductDto,
} from './product.validation';

function computeDiscountPercent(
  originalPriceMinor: number,
  salePriceMinor?: number | null,
): number {
  if (
    salePriceMinor === undefined ||
    salePriceMinor === null ||
    originalPriceMinor <= 0 ||
    salePriceMinor >= originalPriceMinor
  ) {
    return 0;
  }
  return Math.round(((originalPriceMinor - salePriceMinor) * 100) / originalPriceMinor);
}

function sanitizePublicProduct<T extends { digitalFiles?: unknown }>(product: T) {
  const { digitalFiles, ...rest } = product;
  const filesArray = Array.isArray(digitalFiles) ? digitalFiles : [];
  return {
    ...rest,
    digitalFilesCount: filesArray.length,
  };
}

export class StoreProductService {
  static async createProduct(
    data: CreateProductDto,
    actorRole: UserRole = UserRole.ADMIN,
  ) {
    if (
      actorRole !== UserRole.ADMIN &&
      data.status &&
      data.status !== StoreProductStatus.DRAFT
    ) {
      throw ApiError.forbidden(
        'Only administrators can create products with PUBLISHED or ARCHIVED status',
      );
    }

    const category = await prisma.storeCategory.findUnique({
      where: { id: data.categoryId },
      select: { id: true },
    });
    if (!category) {
      throw ApiError.badRequest('Selected store category does not exist');
    }

    const slug = await getUniqueStoreSlug('product', data.name, data.slug);
    const discountPercent = computeDiscountPercent(
      data.originalPriceMinor,
      data.salePriceMinor,
    );

    const publishedAt =
      data.status === StoreProductStatus.PUBLISHED ? new Date() : null;

    return prisma.storeProduct.create({
      data: {
        name: data.name,
        slug,
        shortDescription: data.shortDescription,
        description: data.description,
        categoryId: data.categoryId,
        tags: data.tags ?? [],
        productType: data.productType,
        technologies: data.technologies ?? [],
        programmingLanguage: data.programmingLanguage || null,
        framework: data.framework || null,
        difficultyLevel: data.difficultyLevel || null,
        version: data.version ?? '1.0.0',
        thumbnail: data.thumbnail || null,
        gallery: data.gallery ?? [],
        demoUrl: data.demoUrl || null,
        videoUrl: data.videoUrl || null,
        currency: data.currency,
        originalPriceMinor: data.originalPriceMinor,
        salePriceMinor: data.salePriceMinor ?? null,
        discountPercent,
        discountEndsAt: data.discountEndsAt ? new Date(data.discountEndsAt) : null,
        features: data.features ?? [],
        requirements: data.requirements ?? [],
        includedFiles: data.includedFiles ?? [],
        installGuide: data.installGuide || null,
        documentation: data.documentation || null,
        changelog: (data.changelog ?? Prisma.JsonNull) as Prisma.InputJsonValue,
        faq: (data.faq ?? Prisma.JsonNull) as Prisma.InputJsonValue,
        digitalFiles: [],
        status: data.status ?? StoreProductStatus.DRAFT,
        isFeatured: data.isFeatured ?? false,
        isBestSeller: data.isBestSeller ?? false,
        isNewArrival: data.isNewArrival ?? false,
        maxLicenses: data.maxLicenses ?? null,
        deliveryType: data.deliveryType ?? StoreDeliveryType.INSTANT_DOWNLOAD,
        supportedDeliveryTypes: (data.supportedDeliveryTypes ??
          [data.deliveryType ?? StoreDeliveryType.INSTANT_DOWNLOAD]) as Prisma.InputJsonValue,
        licenseType: data.licenseType ?? null,
        maxActivations: data.maxActivations ?? 1,
        licenseDurationDays: data.licenseDurationDays ?? null,
        installationRequired: data.installationRequired ?? false,
        installationStatusDefault:
          data.installationStatusDefault ??
          (data.installationRequired
            ? StoreInstallationStatus.PENDING
            : StoreInstallationStatus.NOT_REQUIRED),
        supportDurationDays: data.supportDurationDays ?? null,
        updatePolicy: data.updatePolicy ?? StoreUpdatePolicy.FREE_LIFETIME,
        documentationUrl: data.documentationUrl || null,
        productMetadata: (data.productMetadata ?? Prisma.JsonNull) as Prisma.InputJsonValue,
        seo: (data.seo ?? Prisma.JsonNull) as Prisma.InputJsonValue,
        publishedAt,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });
  }

  static async updateProduct(
    id: string,
    data: UpdateProductDto,
    actorRole: UserRole = UserRole.ADMIN,
  ) {
    const existing = await prisma.storeProduct.findUnique({ where: { id } });
    if (!existing) {
      throw ApiError.notFound('Store product not found');
    }

    if (actorRole !== UserRole.ADMIN) {
      if (
        data.status !== undefined &&
        data.status !== (existing.status as StoreProductStatus)
      ) {
        throw ApiError.forbidden(
          'Only administrators can change product publish or archive status',
        );
      }

      const financialFieldChanged =
        (data.originalPriceMinor !== undefined &&
          data.originalPriceMinor !== existing.originalPriceMinor) ||
        (data.salePriceMinor !== undefined &&
          data.salePriceMinor !== existing.salePriceMinor) ||
        (data.currency !== undefined && data.currency !== existing.currency) ||
        (data.maxLicenses !== undefined &&
          data.maxLicenses !== existing.maxLicenses) ||
        (data.discountEndsAt !== undefined &&
          (data.discountEndsAt
            ? new Date(data.discountEndsAt).getTime()
            : null) !== (existing.discountEndsAt ? existing.discountEndsAt.getTime() : null));

      if (financialFieldChanged) {
        throw ApiError.forbidden(
          'Only administrators can modify product pricing, currency, or licensing limits',
        );
      }
    }

    if (data.categoryId) {
      const category = await prisma.storeCategory.findUnique({
        where: { id: data.categoryId },
        select: { id: true },
      });
      if (!category) {
        throw ApiError.badRequest('Selected store category does not exist');
      }
    }

    const effectiveOriginal = data.originalPriceMinor ?? existing.originalPriceMinor;
    const effectiveSale =
      data.salePriceMinor !== undefined ? data.salePriceMinor : existing.salePriceMinor;

    if (effectiveSale !== null && effectiveSale > effectiveOriginal) {
      throw ApiError.badRequest('Sale price cannot exceed original price');
    }

    let slug = existing.slug;
    if (data.slug || (data.name && data.name !== existing.name)) {
      slug = await getUniqueStoreSlug(
        'product',
        data.name ?? existing.name,
        data.slug,
        id,
      );
    }

    const discountPercent = computeDiscountPercent(effectiveOriginal, effectiveSale);
    const publishedAt =
      data.status === StoreProductStatus.PUBLISHED && !existing.publishedAt
        ? new Date()
        : existing.publishedAt;

    return prisma.storeProduct.update({
      where: { id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        slug,
        ...(data.shortDescription !== undefined
          ? { shortDescription: data.shortDescription }
          : {}),
        ...(data.description !== undefined ? { description: data.description } : {}),
        ...(data.categoryId !== undefined ? { categoryId: data.categoryId } : {}),
        ...(data.tags !== undefined ? { tags: data.tags } : {}),
        ...(data.productType !== undefined ? { productType: data.productType } : {}),
        ...(data.technologies !== undefined ? { technologies: data.technologies } : {}),
        ...(data.programmingLanguage !== undefined
          ? { programmingLanguage: data.programmingLanguage || null }
          : {}),
        ...(data.framework !== undefined ? { framework: data.framework || null } : {}),
        ...(data.difficultyLevel !== undefined
          ? { difficultyLevel: data.difficultyLevel || null }
          : {}),
        ...(data.version !== undefined ? { version: data.version } : {}),
        ...(data.thumbnail !== undefined ? { thumbnail: data.thumbnail || null } : {}),
        ...(data.gallery !== undefined ? { gallery: data.gallery } : {}),
        ...(data.demoUrl !== undefined ? { demoUrl: data.demoUrl || null } : {}),
        ...(data.videoUrl !== undefined ? { videoUrl: data.videoUrl || null } : {}),
        ...(data.currency !== undefined ? { currency: data.currency } : {}),
        ...(data.originalPriceMinor !== undefined
          ? { originalPriceMinor: data.originalPriceMinor }
          : {}),
        ...(data.salePriceMinor !== undefined
          ? { salePriceMinor: data.salePriceMinor }
          : {}),
        discountPercent,
        ...(data.discountEndsAt !== undefined
          ? {
              discountEndsAt: data.discountEndsAt
                ? new Date(data.discountEndsAt)
                : null,
            }
          : {}),
        ...(data.features !== undefined ? { features: data.features } : {}),
        ...(data.requirements !== undefined ? { requirements: data.requirements } : {}),
        ...(data.includedFiles !== undefined ? { includedFiles: data.includedFiles } : {}),
        ...(data.installGuide !== undefined
          ? { installGuide: data.installGuide || null }
          : {}),
        ...(data.documentation !== undefined
          ? { documentation: data.documentation || null }
          : {}),
        ...(data.changelog !== undefined
          ? { changelog: (data.changelog ?? Prisma.JsonNull) as Prisma.InputJsonValue }
          : {}),
        ...(data.faq !== undefined
          ? { faq: (data.faq ?? Prisma.JsonNull) as Prisma.InputJsonValue }
          : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
        ...(data.isFeatured !== undefined ? { isFeatured: data.isFeatured } : {}),
        ...(data.isBestSeller !== undefined ? { isBestSeller: data.isBestSeller } : {}),
        ...(data.isNewArrival !== undefined ? { isNewArrival: data.isNewArrival } : {}),
        ...(data.maxLicenses !== undefined ? { maxLicenses: data.maxLicenses } : {}),
        ...(data.deliveryType !== undefined ? { deliveryType: data.deliveryType } : {}),
        ...(data.supportedDeliveryTypes !== undefined
          ? {
              supportedDeliveryTypes: (data.supportedDeliveryTypes ??
                Prisma.JsonNull) as Prisma.InputJsonValue,
            }
          : {}),
        ...(data.licenseType !== undefined ? { licenseType: data.licenseType } : {}),
        ...(data.maxActivations !== undefined ? { maxActivations: data.maxActivations } : {}),
        ...(data.licenseDurationDays !== undefined
          ? { licenseDurationDays: data.licenseDurationDays }
          : {}),
        ...(data.installationRequired !== undefined
          ? { installationRequired: data.installationRequired }
          : {}),
        ...(data.installationStatusDefault !== undefined
          ? { installationStatusDefault: data.installationStatusDefault }
          : {}),
        ...(data.supportDurationDays !== undefined
          ? { supportDurationDays: data.supportDurationDays }
          : {}),
        ...(data.updatePolicy !== undefined ? { updatePolicy: data.updatePolicy } : {}),
        ...(data.documentationUrl !== undefined
          ? { documentationUrl: data.documentationUrl || null }
          : {}),
        ...(data.productMetadata !== undefined
          ? {
              productMetadata: (data.productMetadata ??
                Prisma.JsonNull) as Prisma.InputJsonValue,
            }
          : {}),
        ...(data.seo !== undefined
          ? { seo: (data.seo ?? Prisma.JsonNull) as Prisma.InputJsonValue }
          : {}),
        publishedAt,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });
  }

  static async setPublishStatus(id: string, publish: boolean) {
    const existing = await prisma.storeProduct.findUnique({ where: { id } });
    if (!existing) {
      throw ApiError.notFound('Store product not found');
    }

    const nextStatus = publish
      ? StoreProductStatus.PUBLISHED
      : StoreProductStatus.DRAFT;

    return prisma.storeProduct.update({
      where: { id },
      data: {
        status: nextStatus,
        publishedAt: publish && !existing.publishedAt ? new Date() : existing.publishedAt,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });
  }

  static async duplicateProduct(id: string) {
    const existing = await prisma.storeProduct.findUnique({ where: { id } });
    if (!existing) {
      throw ApiError.notFound('Store product not found');
    }

    const copyName = `${existing.name} (نسخة)`;
    const slug = await getUniqueStoreSlug('product', copyName);

    return prisma.storeProduct.create({
      data: {
        name: copyName,
        slug,
        shortDescription: existing.shortDescription,
        description: existing.description,
        categoryId: existing.categoryId,
        tags: existing.tags as Prisma.InputJsonValue,
        productType: existing.productType,
        technologies: existing.technologies as Prisma.InputJsonValue,
        programmingLanguage: existing.programmingLanguage,
        framework: existing.framework,
        difficultyLevel: existing.difficultyLevel,
        version: existing.version,
        thumbnail: existing.thumbnail,
        gallery: existing.gallery as Prisma.InputJsonValue,
        demoUrl: existing.demoUrl,
        videoUrl: existing.videoUrl,
        currency: existing.currency,
        originalPriceMinor: existing.originalPriceMinor,
        salePriceMinor: existing.salePriceMinor,
        discountPercent: existing.discountPercent,
        discountEndsAt: existing.discountEndsAt,
        features: existing.features as Prisma.InputJsonValue,
        requirements: existing.requirements as Prisma.InputJsonValue,
        includedFiles: existing.includedFiles as Prisma.InputJsonValue,
        installGuide: existing.installGuide,
        documentation: existing.documentation,
        changelog: (existing.changelog ?? Prisma.JsonNull) as Prisma.InputJsonValue,
        faq: (existing.faq ?? Prisma.JsonNull) as Prisma.InputJsonValue,
        digitalFiles: [], // Do not duplicate private R2 keys blindly
        status: StoreProductStatus.DRAFT,
        isFeatured: false,
        isBestSeller: false,
        isNewArrival: false,
        maxLicenses: existing.maxLicenses,
        seo: (existing.seo ?? Prisma.JsonNull) as Prisma.InputJsonValue,
        publishedAt: null,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });
  }

  static async bulkUpdateProducts(
    ids: string[],
    action: 'publish' | 'unpublish' | 'archive' | 'feature' | 'unfeature',
  ) {
    let data: Prisma.StoreProductUpdateManyMutationInput = {};
    switch (action) {
      case 'publish':
        data = { status: StoreProductStatus.PUBLISHED, publishedAt: new Date() };
        break;
      case 'unpublish':
        data = { status: StoreProductStatus.DRAFT };
        break;
      case 'archive':
        data = { status: StoreProductStatus.ARCHIVED };
        break;
      case 'feature':
        data = { isFeatured: true };
        break;
      case 'unfeature':
        data = { isFeatured: false };
        break;
    }

    const res = await prisma.storeProduct.updateMany({
      where: { id: { in: ids } },
      data,
    });
    return { updatedCount: res.count, action };
  }

  static async deleteProduct(id: string) {
    const existing = await prisma.storeProduct.findUnique({
      where: { id },
      include: { _count: { select: { orderItems: true } } },
    });

    if (!existing) {
      throw ApiError.notFound('Store product not found');
    }

    if (existing._count.orderItems > 0) {
      // Preserve order history integrity: archive instead of hard delete if purchased
      const archived = await prisma.storeProduct.update({
        where: { id },
        data: { status: StoreProductStatus.ARCHIVED },
      });
      return { archived: true, deleted: false, product: archived };
    }

    await prisma.storeProduct.delete({ where: { id } });
    return { archived: false, deleted: true, id };
  }

  static async getAdminById(id: string) {
    const product = await prisma.storeProduct.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });
    if (!product) {
      throw ApiError.notFound('Store product not found');
    }
    return product;
  }

  static async getPublicBySlug(slug: string) {
    const product = await prisma.storeProduct.findUnique({
      where: { slug },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });

    if (!product || product.status !== StoreProductStatus.PUBLISHED) {
      throw ApiError.notFound('Store product not found');
    }

    return sanitizePublicProduct(product);
  }

  static async listProducts(query: ListProductsQueryDto, isAdmin: boolean) {
    const { page, limit, skip } = getPaginationOptions({
      page: query.page,
      limit: query.limit,
    });

    const where: Prisma.StoreProductWhereInput = {};

    if (!isAdmin) {
      where.status = StoreProductStatus.PUBLISHED;
    } else if (query.status) {
      where.status = query.status;
    }

    if (query.categoryId) {
      where.categoryId = query.categoryId;
    } else if (query.categorySlug) {
      where.category = { slug: query.categorySlug };
    }

    if (query.productType) {
      where.productType = query.productType;
    }

    if (query.currency) {
      where.currency = query.currency;
    }

    if (query.isFeatured !== undefined) {
      where.isFeatured = query.isFeatured;
    }

    if (query.isBestSeller !== undefined) {
      where.isBestSeller = query.isBestSeller;
    }

    if (query.minPriceMinor !== undefined || query.maxPriceMinor !== undefined) {
      where.originalPriceMinor = {
        ...(query.minPriceMinor !== undefined ? { gte: query.minPriceMinor } : {}),
        ...(query.maxPriceMinor !== undefined ? { lte: query.maxPriceMinor } : {}),
      };
    }

    if (query.search) {
      where.OR = [
        { name: { contains: query.search } },
        { shortDescription: { contains: query.search } },
        { programmingLanguage: { contains: query.search } },
        { framework: { contains: query.search } },
      ];
    }

    let orderBy: Prisma.StoreProductOrderByWithRelationInput = { createdAt: 'desc' };
    switch (query.sort) {
      case 'oldest':
        orderBy = { createdAt: 'asc' };
        break;
      case 'price_asc':
        orderBy = { originalPriceMinor: 'asc' };
        break;
      case 'price_desc':
        orderBy = { originalPriceMinor: 'desc' };
        break;
      case 'best_selling':
        orderBy = { salesCount: 'desc' };
        break;
      case 'newest':
      default:
        orderBy = { createdAt: 'desc' };
        break;
    }

    const [items, total] = await Promise.all([
      prisma.storeProduct.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          category: { select: { id: true, name: true, slug: true } },
        },
      }),
      prisma.storeProduct.count({ where }),
    ]);

    const mapped = isAdmin ? items : items.map(sanitizePublicProduct);
    return createPaginatedResult<unknown>(mapped, total, page, limit);
  }

  static async getFeaturedProducts(limit = 6) {
    const items = await prisma.storeProduct.findMany({
      where: {
        status: StoreProductStatus.PUBLISHED,
        isFeatured: true,
      },
      take: limit,
      orderBy: { publishedAt: 'desc' },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });

    return items.map(sanitizePublicProduct);
  }

  static async getBestSellers(limit = 6) {
    const items = await prisma.storeProduct.findMany({
      where: {
        status: StoreProductStatus.PUBLISHED,
      },
      take: limit,
      orderBy: [{ salesCount: 'desc' }, { isBestSeller: 'desc' }],
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });

    return items.map(sanitizePublicProduct);
  }
}
