import { Prisma } from '@prisma/client';
import { prisma } from '../../../config/prisma.config';
import { ApiError } from '../../../utils/api-error';
import { createPaginatedResult, getPaginationOptions } from '../../../utils/pagination';
import { DigitalFileMeta, StorePaymentStatus } from '../store.types';
import { PrivateStorageService } from './private-storage.service';
import {
  ExtendEntitlementDto,
  GenerateDownloadUrlDto,
  ListAdminDownloadsQueryDto,
  ToggleEntitlementDto,
} from './download.validation';

export class StoreDownloadService {
  static async uploadProductDigitalFile(
    productId: string,
    file: Express.Multer.File,
    version?: string,
  ) {
    const product = await prisma.storeProduct.findUnique({ where: { id: productId } });
    if (!product) {
      throw ApiError.notFound('Store product not found');
    }

    const meta = await PrivateStorageService.uploadPrivateFile(
      file,
      productId,
      version || product.version || '1.0.0',
    );

    const existingFiles = Array.isArray(product.digitalFiles)
      ? (product.digitalFiles as unknown as DigitalFileMeta[])
      : [];

    const updatedFiles = [...existingFiles, meta];

    await prisma.storeProduct.update({
      where: { id: productId },
      data: {
        digitalFiles: updatedFiles as unknown as Prisma.InputJsonValue,
      },
    });

    return meta;
  }

  static async deleteProductDigitalFile(productId: string, fileId: string) {
    const product = await prisma.storeProduct.findUnique({ where: { id: productId } });
    if (!product) {
      throw ApiError.notFound('Store product not found');
    }

    const existingFiles = Array.isArray(product.digitalFiles)
      ? (product.digitalFiles as unknown as DigitalFileMeta[])
      : [];

    const target = existingFiles.find(f => f.id === fileId);
    if (!target) {
      throw ApiError.notFound('Digital file not found on product');
    }

    await PrivateStorageService.deletePrivateFile(target.key);

    const remainingFiles = existingFiles.filter(f => f.id !== fileId);
    await prisma.storeProduct.update({
      where: { id: productId },
      data: {
        digitalFiles: remainingFiles as unknown as Prisma.InputJsonValue,
      },
    });

    return { deleted: true, fileId };
  }

  private static async loadAuthorizedPaidOrder(orderId: string) {
    const order = await prisma.storeOrder.findUnique({
      where: { id: orderId },
      include: {
        downloads: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                slug: true,
                version: true,
                thumbnail: true,
                digitalFiles: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    if (order.paymentStatus !== StorePaymentStatus.PAID) {
      throw ApiError.forbidden(
        'Downloads are only available after payment confirmation',
      );
    }

    return order;
  }

  private static resolveEntitlementFiles(entitlement: {
    files: unknown;
    product?: { digitalFiles?: unknown } | null;
  }): DigitalFileMeta[] {
    const productFiles = Array.isArray(entitlement.product?.digitalFiles)
      ? (entitlement.product!.digitalFiles as unknown as DigitalFileMeta[])
      : [];
    if (productFiles.length > 0) {
      return productFiles;
    }
    return Array.isArray(entitlement.files)
      ? (entitlement.files as unknown as DigitalFileMeta[])
      : [];
  }

  static async listCustomerDownloads(orderId: string) {
    const order = await this.loadAuthorizedPaidOrder(orderId);

    return {
      orderNumber: order.orderNumber,
      paymentStatus: order.paymentStatus,
      createdAt: order.createdAt,
      entitlements: order.downloads.map(d => {
        const files = this.resolveEntitlementFiles(d);
        const isExpired = Boolean(d.expiresAt && d.expiresAt <= new Date());
        const isExhausted = d.downloadLimit !== -1 && d.downloadCount >= d.downloadLimit;
        return {
          id: d.id,
          productId: d.productId,
          product: d.product
            ? {
                id: d.product.id,
                name: d.product.name,
                slug: d.product.slug,
                version: d.product.version,
                thumbnail: d.product.thumbnail,
              }
            : null,
          isActive: d.isActive,
          isExpired,
          isExhausted,
          downloadLimit: d.downloadLimit,
          downloadCount: d.downloadCount,
          remainingDownloads:
            d.downloadLimit === -1
              ? null
              : Math.max(0, d.downloadLimit - d.downloadCount),
          expiresAt: d.expiresAt,
          lastDownloadAt: d.lastDownloadAt,
          // Never expose private R2 key to customer
          files: files.map(f => ({
            id: f.id,
            originalName: f.originalName,
            mimeType: f.mimeType,
            size: f.size,
            version: f.version,
          })),
        };
      }),
    };
  }

  static async generateAuthorizedDownloadUrl(
    orderId: string,
    dto: GenerateDownloadUrlDto,
  ) {
    const order = await this.loadAuthorizedPaidOrder(orderId);

    const entitlement = order.downloads.find(d => d.productId === dto.productId);
    if (!entitlement) {
      throw ApiError.forbidden('This product is not included in your order');
    }

    if (!entitlement.isActive) {
      throw ApiError.forbidden('Download access has been revoked for this order');
    }

    if (entitlement.expiresAt && entitlement.expiresAt <= new Date()) {
      throw ApiError.forbidden('Download access has expired');
    }

    if (
      entitlement.downloadLimit !== -1 &&
      entitlement.downloadCount >= entitlement.downloadLimit
    ) {
      throw ApiError.forbidden('Maximum download limit has been reached');
    }

    const files = this.resolveEntitlementFiles(entitlement);
    const targetFile = files.find(f => f.id === dto.fileId);
    if (!targetFile) {
      throw ApiError.notFound('Requested digital file was not found');
    }

    // Atomic conditional increment to prevent concurrent race-condition bypass
    await prisma.$transaction(async tx => {
      const updateResult = await tx.storeDownload.updateMany({
        where: {
          id: entitlement.id,
          isActive: true,
          ...(entitlement.downloadLimit !== -1
            ? { downloadCount: { lt: entitlement.downloadLimit } }
            : {}),
        },
        data: {
          downloadCount: { increment: 1 },
          lastDownloadAt: new Date(),
        },
      });

      if (updateResult.count === 0) {
        throw ApiError.forbidden(
          'Download limit exceeded or entitlement is no longer active',
        );
      }

      await tx.storeOrderActivity.create({
        data: {
          orderId: order.id,
          action: 'DOWNLOAD_GENERATED',
          actorType: 'CUSTOMER',
          metadata: {
            entitlementId: entitlement.id,
            productId: dto.productId,
            fileId: dto.fileId,
            filename: targetFile.originalName,
            version: targetFile.version,
          },
        },
      });
    });

    const signed = await PrivateStorageService.generateSignedDownloadUrl(
      targetFile.key,
      targetFile.originalName,
    );

    return {
      downloadUrl: signed.url,
      expiresInSeconds: signed.expiresInSeconds,
      filename: targetFile.originalName,
      remainingDownloads:
        entitlement.downloadLimit === -1
          ? null
          : Math.max(0, entitlement.downloadLimit - (entitlement.downloadCount + 1)),
    };
  }

  static async setEntitlementStatus(
    entitlementId: string,
    adminId: string,
    dto: ToggleEntitlementDto,
  ) {
    const entitlement = await prisma.storeDownload.findUnique({
      where: { id: entitlementId },
    });

    if (!entitlement) {
      throw ApiError.notFound('Download entitlement not found');
    }

    return prisma.$transaction(async tx => {
      const updated = await tx.storeDownload.update({
        where: { id: entitlementId },
        data: { isActive: dto.isActive },
      });

      await tx.storeOrderActivity.create({
        data: {
          orderId: entitlement.orderId,
          action: dto.isActive ? 'DOWNLOAD_ACCESS_RESTORED' : 'DOWNLOAD_ACCESS_REVOKED',
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: {
            entitlementId,
            productId: entitlement.productId,
            reason: dto.reason ?? null,
          },
        },
      });

      return updated;
    });
  }

  static async extendEntitlement(
    entitlementId: string,
    adminId: string,
    dto: ExtendEntitlementDto,
  ) {
    const entitlement = await prisma.storeDownload.findUnique({
      where: { id: entitlementId },
    });

    if (!entitlement) {
      throw ApiError.notFound('Download entitlement not found');
    }

    const baseDate =
      entitlement.expiresAt && entitlement.expiresAt > new Date()
        ? entitlement.expiresAt
        : new Date();
    const nextExpiresAt =
      dto.extendDays !== undefined && dto.extendDays > 0
        ? new Date(baseDate.getTime() + dto.extendDays * 24 * 60 * 60 * 1000)
        : entitlement.expiresAt;

    const nextLimit =
      dto.newDownloadLimit !== undefined
        ? dto.newDownloadLimit
        : entitlement.downloadLimit;

    return prisma.$transaction(async tx => {
      const updated = await tx.storeDownload.update({
        where: { id: entitlementId },
        data: {
          expiresAt: nextExpiresAt,
          downloadLimit: nextLimit,
        },
      });

      await tx.storeOrderActivity.create({
        data: {
          orderId: entitlement.orderId,
          action: 'DOWNLOAD_ENTITLEMENT_EXTENDED',
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: {
            entitlementId,
            extendDays: dto.extendDays ?? 0,
            newDownloadLimit: nextLimit,
            reason: dto.reason ?? null,
          },
        },
      });

      return updated;
    });
  }

  static async listAdminEntitlements(query: ListAdminDownloadsQueryDto) {
    const { page, limit, skip } = getPaginationOptions({
      page: query.page,
      limit: query.limit,
    });

    const where: Prisma.StoreDownloadWhereInput = {};
    if (query.productId) where.productId = query.productId;
    if (query.search) {
      where.OR = [
        { customerEmail: { contains: query.search } },
        { order: { orderNumber: { contains: query.search } } },
        { product: { name: { contains: query.search } } },
      ];
    }

    const now = new Date();
    if (query.status === 'revoked') {
      where.isActive = false;
    } else if (query.status === 'expired') {
      where.isActive = true;
      where.expiresAt = { lte: now };
    } else if (query.status === 'active') {
      where.isActive = true;
    }

    const allRows = await prisma.storeDownload.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        order: {
          select: {
            id: true,
            orderNumber: true,
            customerName: true,
            customerEmail: true,
            paymentStatus: true,
          },
        },
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            version: true,
          },
        },
      },
    });

    const filtered =
      query.status === 'exhausted'
        ? allRows.filter(
            r => r.downloadLimit !== -1 && r.downloadCount >= r.downloadLimit,
          )
        : query.status === 'active'
          ? allRows.filter(
              r =>
                (!r.expiresAt || r.expiresAt > now) &&
                (r.downloadLimit === -1 || r.downloadCount < r.downloadLimit),
            )
          : allRows;

    const total = filtered.length;
    const paged = filtered.slice(skip, skip + limit);
    return createPaginatedResult(paged, total, page, limit);
  }

  static async getAdminEntitlementHistory(entitlementId: string) {
    const entitlement = await prisma.storeDownload.findUnique({
      where: { id: entitlementId },
      include: {
        order: {
          select: {
            id: true,
            orderNumber: true,
            customerName: true,
            customerEmail: true,
            paymentStatus: true,
          },
        },
        product: {
          select: { id: true, name: true, slug: true, version: true },
        },
      },
    });

    if (!entitlement) {
      throw ApiError.notFound('Download entitlement not found');
    }

    const activities = await prisma.storeOrderActivity.findMany({
      where: {
        orderId: entitlement.orderId,
        action: {
          in: [
            'DOWNLOAD_GENERATED',
            'DOWNLOAD_ACCESS_REVOKED',
            'DOWNLOAD_ACCESS_RESTORED',
            'DOWNLOAD_ENTITLEMENT_EXTENDED',
            'PAYMENT_CONFIRMED',
          ],
        },
      },
      orderBy: { createdAt: 'desc' },
      include: {
        actor: { select: { id: true, name: true, email: true } },
      },
    });

    return { entitlement, history: activities };
  }
}
