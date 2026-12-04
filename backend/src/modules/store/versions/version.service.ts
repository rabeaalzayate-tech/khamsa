import { Prisma } from '@prisma/client';
import { prisma } from '../../../config/prisma.config';
import { ApiError } from '../../../utils/api-error';
import { verifyGuestOrderTokenHash } from '../orders/guest-order-access.middleware';
import { PrivateStorageService } from '../downloads/private-storage.service';
import { DigitalFileMeta, StoreLicenseStatus, StoreUpdatePolicy } from '../store.types';
import { PublishVersionDto } from './version.validation';

export class StoreVersionService {
  static async publishVersion(productId: string, dto: PublishVersionDto) {
    const product = await prisma.storeProduct.findUnique({
      where: { id: productId },
    });
    if (!product) {
      throw ApiError.notFound('Store product not found');
    }

    const existing = await prisma.storeProductVersion.findUnique({
      where: { productId_version: { productId, version: dto.version } },
    });
    if (existing) {
      throw ApiError.conflict(`Version ${dto.version} already exists for this product`);
    }

    const files =
      dto.useProductDigitalFiles && Array.isArray(product.digitalFiles)
        ? product.digitalFiles
        : [];

    return prisma.$transaction(async tx => {
      const created = await tx.storeProductVersion.create({
        data: {
          productId,
          version: dto.version,
          releaseDate: new Date(),
          releaseNotes: dto.releaseNotes ?? null,
          changelog: dto.changelog as Prisma.InputJsonValue,
          files: files as Prisma.InputJsonValue,
          minimumRequirements: (dto.minimumRequirements ??
            Prisma.JsonNull) as Prisma.InputJsonValue,
          isPaidUpdate: dto.isPaidUpdate ?? false,
          isPublished: dto.isPublished ?? true,
        },
      });

      if (dto.isPublished ?? true) {
        const existingChangelog = Array.isArray(product.changelog)
          ? (product.changelog as Array<Record<string, unknown>>)
          : [];
        const nextChangelog = [
          {
            version: dto.version,
            date: new Date().toISOString().slice(0, 10),
            changes: dto.changelog,
          },
          ...existingChangelog,
        ];

        await tx.storeProduct.update({
          where: { id: productId },
          data: {
            version: dto.version,
            changelog: nextChangelog as Prisma.InputJsonValue,
          },
        });
      }

      return created;
    });
  }

  static async listPublicVersions(productId: string) {
    const versions = await prisma.storeProductVersion.findMany({
      where: { productId, isPublished: true },
      orderBy: { releaseDate: 'desc' },
    });

    return versions.map(v => ({
      id: v.id,
      productId: v.productId,
      version: v.version,
      releaseDate: v.releaseDate,
      releaseNotes: v.releaseNotes,
      changelog: v.changelog,
      minimumRequirements: v.minimumRequirements,
      isPaidUpdate: v.isPaidUpdate,
      filesCount: Array.isArray(v.files) ? v.files.length : 0,
    }));
  }

  static async getEligibleVersionDownload(
    productId: string,
    versionId: string,
    cookieEntries: Array<{ orderNumber: string; rawToken: string }>,
  ) {
    const now = new Date();
    const orderIds: string[] = [];

    for (const entry of cookieEntries) {
      const order = await prisma.storeOrder.findUnique({
        where: { orderNumber: entry.orderNumber },
        select: {
          id: true,
          accessTokenHash: true,
          tokenExpiresAt: true,
          tokenRevokedAt: true,
        },
      });
      if (
        order &&
        order.accessTokenHash &&
        !order.tokenRevokedAt &&
        (!order.tokenExpiresAt || order.tokenExpiresAt > now) &&
        verifyGuestOrderTokenHash(entry.rawToken, order.accessTokenHash)
      ) {
        orderIds.push(order.id);
      }
    }

    if (orderIds.length === 0) {
      throw ApiError.forbidden('Authorized guest order cookie required');
    }

    const version = await prisma.storeProductVersion.findUnique({
      where: { id: versionId },
      include: { product: true },
    });

    if (!version || version.productId !== productId || !version.isPublished) {
      throw ApiError.notFound('Product version not found');
    }

    const license = await prisma.softwareLicense.findFirst({
      where: {
        orderId: { in: orderIds },
        productId,
        status: StoreLicenseStatus.ACTIVE,
        revokedAt: null,
      },
    });

    if (!license || (license.expiresAt && license.expiresAt <= now)) {
      throw ApiError.forbidden('An active license for this product is required');
    }

    if (version.isPaidUpdate) {
      throw ApiError.forbidden('This version is a paid upgrade and requires upgrade purchase');
    }

    const policy = version.product.updatePolicy;
    if (policy === StoreUpdatePolicy.NONE || policy === StoreUpdatePolicy.PAID_UPGRADE) {
      throw ApiError.forbidden('Your license update policy does not include free updates');
    }

    if (policy === StoreUpdatePolicy.FREE_FOR_DURATION) {
      const days = version.product.supportDurationDays ?? 365;
      const endsAt = new Date(license.issuedAt.getTime() + days * 24 * 60 * 60 * 1000);
      if (endsAt <= now) {
        throw ApiError.forbidden('Your free update period has expired');
      }
    }

    const files = Array.isArray(version.files)
      ? (version.files as unknown as DigitalFileMeta[])
      : [];

    const downloadLinks = await Promise.all(
      files.map(async f => {
        const signed = await PrivateStorageService.generateSignedDownloadUrl(
          f.key,
          f.originalName || f.filename,
          120,
        );
        return {
          id: f.id,
          filename: f.originalName || f.filename,
          version: version.version,
          downloadUrl: signed.url,
          expiresInSeconds: signed.expiresInSeconds,
        };
      }),
    );

    return {
      version: version.version,
      files: downloadLinks,
    };
  }
}
