import crypto from 'crypto';
import { Prisma } from '@prisma/client';
import { prisma } from '../../../config/prisma.config';
import { env } from '../../../config/env.config';
import { ApiError } from '../../../utils/api-error';
import { createPaginatedResult, getPaginationOptions } from '../../../utils/pagination';
import { verifyGuestOrderTokenHash } from '../orders/guest-order-access.middleware';
import { StoreSettingsService } from '../store-settings/store-settings.service';
import {
  StoreLicenseStatus,
  StoreLicenseType,
  StoreUpdatePolicy,
} from '../store.types';
import {
  ActivateLicenseDto,
  DeactivateLicenseDto,
  ExtendLicenseDto,
  ListAdminLicensesQueryDto,
  ResetActivationsDto,
  RevokeLicenseDto,
  ValidateLicenseDto,
} from './license.validation';

export function generateRawLicenseKey(): string {
  const hex = crypto.randomBytes(20).toString('hex').toUpperCase();
  const chunks = hex.match(/.{1,4}/g) ?? [hex];
  return `FC-${chunks.slice(0, 5).join('-')}`;
}

export function hashLicenseKey(rawKey: string): string {
  const normalized = rawKey.trim().toUpperCase();
  return crypto
    .createHmac('sha256', env.DOWNLOAD_TOKEN_SECRET)
    .update(`license:${normalized}`)
    .digest('hex');
}

export function hashActivationIdentifier(identifier: string): string {
  const normalized = identifier.trim().toLowerCase();
  return crypto
    .createHmac('sha256', env.DOWNLOAD_TOKEN_SECRET)
    .update(`activation:${normalized}`)
    .digest('hex');
}

export function hashCustomerReference(email: string): string {
  return crypto
    .createHmac('sha256', env.DOWNLOAD_TOKEN_SECRET)
    .update(`cust:${email.trim().toLowerCase()}`)
    .digest('hex')
    .slice(0, 24);
}

function getEffectiveLicenseStatus(license: {
  status: string;
  revokedAt?: Date | null;
  expiresAt?: Date | null;
}): StoreLicenseStatus {
  if (license.revokedAt || license.status === StoreLicenseStatus.REVOKED) {
    return StoreLicenseStatus.REVOKED;
  }
  if (license.status === StoreLicenseStatus.SUSPENDED) {
    return StoreLicenseStatus.SUSPENDED;
  }
  if (license.expiresAt && license.expiresAt <= new Date()) {
    return StoreLicenseStatus.EXPIRED;
  }
  return StoreLicenseStatus.ACTIVE;
}

function sanitizeLicenseRecord<T extends { licenseKeyHash?: unknown }>(lic: T) {
  const { licenseKeyHash: _h, ...safe } = lic;
  return safe;
}

export class StoreLicenseService {
  /**
   * Idempotently issues a SoftwareLicense for an order item inside a DB transaction.
   * Only called after payment is confirmed as PAID.
   */
  static async issueLicenseForOrderItemTx(
    tx: Prisma.TransactionClient,
    params: {
      orderId: string;
      orderItemId: string;
      productId: string;
      customerEmail: string;
      licenseType?: StoreLicenseType | null;
      maxActivations?: number;
      licenseDurationDays?: number | null;
    },
  ) {
    const existing = await tx.softwareLicense.findUnique({
      where: { orderItemId: params.orderItemId },
    });

    if (existing) {
      return {
        license: sanitizeLicenseRecord(existing),
        rawLicenseKey: null as string | null,
        alreadyIssued: true,
      };
    }

    const rawLicenseKey = generateRawLicenseKey();
    const licenseKeyHash = hashLicenseKey(rawLicenseKey);
    const licenseKeyLast4 = rawLicenseKey.slice(-4);
    const now = new Date();
    const expiresAt = params.licenseDurationDays
      ? new Date(now.getTime() + params.licenseDurationDays * 24 * 60 * 60 * 1000)
      : null;

    const created = await tx.softwareLicense.create({
      data: {
        orderId: params.orderId,
        orderItemId: params.orderItemId,
        productId: params.productId,
        customerEmail: params.customerEmail.toLowerCase(),
        customerReference: hashCustomerReference(params.customerEmail),
        licenseKeyHash,
        licenseKeyLast4,
        licenseType: params.licenseType ?? StoreLicenseType.SINGLE_DOMAIN,
        status: StoreLicenseStatus.ACTIVE,
        maxActivations: Math.max(1, params.maxActivations ?? 1),
        currentActivations: 0,
        issuedAt: now,
        startsAt: now,
        expiresAt,
      },
    });

    await tx.storeOrderActivity.create({
      data: {
        orderId: params.orderId,
        action: 'LICENSE_ISSUED',
        actorType: 'SYSTEM',
        metadata: {
          licenseId: created.id,
          productId: params.productId,
          licenseType: created.licenseType,
          maxActivations: created.maxActivations,
          licenseKeyLast4,
        },
      },
    });

    return {
      license: sanitizeLicenseRecord(created),
      rawLicenseKey,
      alreadyIssued: false,
    };
  }

  static async activateLicense(dto: ActivateLicenseDto) {
    const keyHash = hashLicenseKey(dto.licenseKey);
    const identifierHash = hashActivationIdentifier(dto.identifier);
    const now = new Date();

    const result = await prisma.$transaction(async tx => {
      const license = await tx.softwareLicense.findUnique({
        where: { licenseKeyHash: keyHash },
        include: {
          product: { select: { id: true, name: true, version: true } },
        },
      });

      if (!license) {
        throw ApiError.forbidden('Invalid license key');
      }

      if (dto.productId && license.productId !== dto.productId) {
        throw ApiError.forbidden('License key does not belong to this product');
      }

      const effectiveStatus = getEffectiveLicenseStatus(license);
      if (effectiveStatus !== StoreLicenseStatus.ACTIVE) {
        throw ApiError.forbidden(
          effectiveStatus === StoreLicenseStatus.EXPIRED
            ? 'License has expired'
            : 'License is not active',
        );
      }

      const existingActivation = await tx.softwareLicenseActivation.findUnique({
        where: {
          licenseId_activationIdentifierHash: {
            licenseId: license.id,
            activationIdentifierHash: identifierHash,
          },
        },
      });

      if (existingActivation && existingActivation.status === 'ACTIVE') {
        const updatedAct = await tx.softwareLicenseActivation.update({
          where: { id: existingActivation.id },
          data: { lastValidatedAt: now },
        });
        return {
          activated: true,
          alreadyActive: true,
          licenseId: license.id,
          productName: license.product.name,
          licenseType: license.licenseType,
          currentActivations: license.currentActivations,
          maxActivations: license.maxActivations,
          expiresAt: license.expiresAt,
          activationId: updatedAct.id,
        };
      }

      // Atomic activation slot reservation
      const slotReserved = await tx.softwareLicense.updateMany({
        where: {
          id: license.id,
          status: StoreLicenseStatus.ACTIVE,
          revokedAt: null,
          currentActivations: { lt: license.maxActivations },
        },
        data: {
          currentActivations: { increment: 1 },
        },
      });

      if (slotReserved.count !== 1) {
        throw ApiError.forbidden('Maximum activation limit reached for this license');
      }

      const activation = existingActivation
        ? await tx.softwareLicenseActivation.update({
            where: { id: existingActivation.id },
            data: {
              status: 'ACTIVE',
              activationType: dto.activationType,
              activationLabel: dto.label?.slice(0, 80) ?? null,
              activatedAt: now,
              lastValidatedAt: now,
              deactivatedAt: null,
            },
          })
        : await tx.softwareLicenseActivation.create({
            data: {
              licenseId: license.id,
              activationIdentifierHash: identifierHash,
              activationLabel: dto.label?.slice(0, 80) ?? null,
              activationType: dto.activationType,
              status: 'ACTIVE',
              activatedAt: now,
              lastValidatedAt: now,
            },
          });

      await tx.storeOrderActivity.create({
        data: {
          orderId: license.orderId,
          action: 'LICENSE_ACTIVATED',
          actorType: 'CUSTOMER',
          metadata: {
            licenseId: license.id,
            activationId: activation.id,
            activationType: dto.activationType,
          },
        },
      });

      return {
        activated: true,
        alreadyActive: false,
        licenseId: license.id,
        productName: license.product.name,
        licenseType: license.licenseType,
        currentActivations: license.currentActivations + 1,
        maxActivations: license.maxActivations,
        expiresAt: license.expiresAt,
        activationId: activation.id,
      };
    });

    return result;
  }

  static async validateLicense(dto: ValidateLicenseDto) {
    const keyHash = hashLicenseKey(dto.licenseKey);
    const license = await prisma.softwareLicense.findUnique({
      where: { licenseKeyHash: keyHash },
      include: {
        product: { select: { id: true, name: true, version: true } },
      },
    });

    if (!license) {
      throw ApiError.forbidden('Invalid license key');
    }

    if (dto.productId && license.productId !== dto.productId) {
      throw ApiError.forbidden('License key does not belong to this product');
    }

    const effectiveStatus = getEffectiveLicenseStatus(license);
    if (effectiveStatus !== StoreLicenseStatus.ACTIVE) {
      return {
        valid: false,
        status: effectiveStatus,
        expiresAt: license.expiresAt,
      };
    }

    let identifierActivated = false;
    if (dto.identifier) {
      const identifierHash = hashActivationIdentifier(dto.identifier);
      const act = await prisma.softwareLicenseActivation.findUnique({
        where: {
          licenseId_activationIdentifierHash: {
            licenseId: license.id,
            activationIdentifierHash: identifierHash,
          },
        },
      });
      identifierActivated = Boolean(act && act.status === 'ACTIVE');
    }

    return {
      valid: true,
      status: effectiveStatus,
      licenseType: license.licenseType,
      productName: license.product.name,
      currentVersion: license.product.version,
      currentActivations: license.currentActivations,
      maxActivations: license.maxActivations,
      expiresAt: license.expiresAt,
      identifierActivated,
    };
  }

  static async deactivateLicense(dto: DeactivateLicenseDto) {
    const keyHash = hashLicenseKey(dto.licenseKey);
    const identifierHash = hashActivationIdentifier(dto.identifier);
    const now = new Date();

    return prisma.$transaction(async tx => {
      const license = await tx.softwareLicense.findUnique({
        where: { licenseKeyHash: keyHash },
      });
      if (!license) {
        throw ApiError.forbidden('Invalid license key');
      }

      const act = await tx.softwareLicenseActivation.findUnique({
        where: {
          licenseId_activationIdentifierHash: {
            licenseId: license.id,
            activationIdentifierHash: identifierHash,
          },
        },
      });

      if (!act || act.status !== 'ACTIVE') {
        throw ApiError.notFound('Active activation not found for this identifier');
      }

      await tx.softwareLicenseActivation.update({
        where: { id: act.id },
        data: { status: 'DEACTIVATED', deactivatedAt: now },
      });

      const nextCount = Math.max(0, license.currentActivations - 1);
      await tx.softwareLicense.update({
        where: { id: license.id },
        data: { currentActivations: nextCount },
      });

      await tx.storeOrderActivity.create({
        data: {
          orderId: license.orderId,
          action: 'LICENSE_DEACTIVATED',
          actorType: 'CUSTOMER',
          metadata: { licenseId: license.id, activationId: act.id },
        },
      });

      return {
        deactivated: true,
        currentActivations: nextCount,
        maxActivations: license.maxActivations,
      };
    });
  }

  private static async resolveAuthorizedOrderIdsFromCookies(
    entries: Array<{ orderNumber: string; rawToken: string }>,
  ): Promise<string[]> {
    const orderIds: string[] = [];
    const now = new Date();

    for (const entry of entries) {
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

    return orderIds;
  }

  static async listCustomerLicenses(
    cookieEntries: Array<{ orderNumber: string; rawToken: string }>,
  ) {
    const orderIds = await this.resolveAuthorizedOrderIdsFromCookies(cookieEntries);
    if (orderIds.length === 0) {
      return { licenses: [], supportInfo: null };
    }

    const settings = await StoreSettingsService.getOrCreateSettings();

    const licenses = await prisma.softwareLicense.findMany({
      where: { orderId: { in: orderIds } },
      include: {
        order: { select: { orderNumber: true, paymentStatus: true } },
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            version: true,
            documentationUrl: true,
            updatePolicy: true,
            supportDurationDays: true,
          },
        },
        activations: {
          where: { status: 'ACTIVE' },
          select: {
            id: true,
            activationLabel: true,
            activationType: true,
            activatedAt: true,
            lastValidatedAt: true,
          },
          orderBy: { activatedAt: 'desc' },
        },
      },
      orderBy: { issuedAt: 'desc' },
    });

    const productIds = Array.from(new Set(licenses.map(l => l.productId)));
    const latestVersions = await prisma.storeProductVersion.findMany({
      where: { productId: { in: productIds }, isPublished: true },
      orderBy: { releaseDate: 'desc' },
    });

    const enriched = licenses.map(lic => {
      const safe = sanitizeLicenseRecord(lic);
      const effectiveStatus = getEffectiveLicenseStatus(lic);
      const latestVer = latestVersions.find(v => v.productId === lic.productId) ?? null;

      let updateEligible = false;
      if (effectiveStatus === StoreLicenseStatus.ACTIVE && latestVer) {
        if (!latestVer.isPaidUpdate) {
          if (lic.product.updatePolicy === StoreUpdatePolicy.FREE_LIFETIME) {
            updateEligible = true;
          } else if (lic.product.updatePolicy === StoreUpdatePolicy.FREE_FOR_DURATION) {
            const supportDays = lic.product.supportDurationDays ?? 365;
            const supportEnds = new Date(
              lic.issuedAt.getTime() + supportDays * 24 * 60 * 60 * 1000,
            );
            updateEligible = supportEnds > new Date();
          }
        }
      }

      return {
        ...safe,
        effectiveStatus,
        latestVersion: latestVer
          ? {
              version: latestVer.version,
              releaseDate: latestVer.releaseDate,
              isPaidUpdate: latestVer.isPaidUpdate,
              updateEligible,
            }
          : null,
      };
    });

    return {
      licenses: enriched,
      supportInfo: {
        storeEmail: settings.storeEmail,
        whatsappNumber: settings.whatsappNumber,
        supportInfo: settings.supportInfo,
      },
    };
  }

  /**
   * Generates and stores a fresh CSPRNG license key for a customer's own verified license,
   * returning the raw key ONCE over HTTPS (never stored in DB).
   */
  static async rotateCustomerLicenseKey(
    licenseId: string,
    cookieEntries: Array<{ orderNumber: string; rawToken: string }>,
  ) {
    const orderIds = await this.resolveAuthorizedOrderIdsFromCookies(cookieEntries);
    if (orderIds.length === 0) {
      throw ApiError.forbidden('Guest order access cookie required');
    }

    const license = await prisma.softwareLicense.findUnique({
      where: { id: licenseId },
    });

    if (!license || !orderIds.includes(license.orderId)) {
      throw ApiError.forbidden('License access denied');
    }

    if (getEffectiveLicenseStatus(license) !== StoreLicenseStatus.ACTIVE) {
      throw ApiError.forbidden('Cannot rotate key for an inactive, expired, or revoked license');
    }

    const rawLicenseKey = generateRawLicenseKey();
    const licenseKeyHash = hashLicenseKey(rawLicenseKey);
    const licenseKeyLast4 = rawLicenseKey.slice(-4);

    await prisma.$transaction(async tx => {
      await tx.softwareLicense.update({
        where: { id: license.id },
        data: { licenseKeyHash, licenseKeyLast4 },
      });
      await tx.storeOrderActivity.create({
        data: {
          orderId: license.orderId,
          action: 'LICENSE_KEY_ROTATED',
          actorType: 'CUSTOMER',
          metadata: { licenseId: license.id, licenseKeyLast4 },
        },
      });
    });

    return {
      licenseId: license.id,
      rawLicenseKey,
      licenseKeyLast4,
    };
  }

  // ==========================================
  // ADMIN LICENSE MANAGEMENT (ADMIN ONLY)
  // ==========================================

  static async listAdminLicenses(query: ListAdminLicensesQueryDto) {
    const { page, limit, skip } = getPaginationOptions({
      page: query.page,
      limit: query.limit,
    });

    const where: Prisma.SoftwareLicenseWhereInput = {};
    if (query.status) where.status = query.status;
    if (query.productId) where.productId = query.productId;
    if (query.licenseType) where.licenseType = query.licenseType;
    if (query.expiringWithinDays) {
      const now = new Date();
      const until = new Date(
        now.getTime() + query.expiringWithinDays * 24 * 60 * 60 * 1000,
      );
      where.expiresAt = { gte: now, lte: until };
    }
    if (query.search) {
      where.OR = [
        { customerEmail: { contains: query.search } },
        { licenseKeyLast4: { contains: query.search } },
        { order: { orderNumber: { contains: query.search } } },
      ];
    }

    const [items, total] = await Promise.all([
      prisma.softwareLicense.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          product: { select: { id: true, name: true, slug: true, version: true } },
          order: { select: { id: true, orderNumber: true, paymentStatus: true } },
        },
      }),
      prisma.softwareLicense.count({ where }),
    ]);

    return createPaginatedResult(
      items.map(lic => ({
        ...sanitizeLicenseRecord(lic),
        effectiveStatus: getEffectiveLicenseStatus(lic),
      })),
      page,
      limit,
      total,
    );
  }

  static async getAdminLicenseById(id: string) {
    const license = await prisma.softwareLicense.findUnique({
      where: { id },
      include: {
        product: { select: { id: true, name: true, slug: true, version: true } },
        order: {
          select: {
            id: true,
            orderNumber: true,
            customerName: true,
            customerEmail: true,
            paymentStatus: true,
          },
        },
        activations: { orderBy: { activatedAt: 'desc' } },
      },
    });

    if (!license) {
      throw ApiError.notFound('License not found');
    }

    const auditLogs = await prisma.storeOrderActivity.findMany({
      where: {
        orderId: license.orderId,
        action: { startsWith: 'LICENSE_' },
      },
      orderBy: { createdAt: 'desc' },
    });

    return {
      ...sanitizeLicenseRecord(license),
      effectiveStatus: getEffectiveLicenseStatus(license),
      auditLogs,
    };
  }

  static async revokeLicense(id: string, adminId: string, dto: RevokeLicenseDto) {
    const license = await prisma.softwareLicense.findUnique({ where: { id } });
    if (!license) throw ApiError.notFound('License not found');

    const now = new Date();
    const updated = await prisma.$transaction(async tx => {
      const lic = await tx.softwareLicense.update({
        where: { id },
        data: {
          status: StoreLicenseStatus.REVOKED,
          revokedAt: now,
          revokeReason: dto.reason ?? 'Revoked by administrator',
        },
      });
      await tx.storeOrderActivity.create({
        data: {
          orderId: license.orderId,
          action: 'LICENSE_REVOKED',
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: { licenseId: id, reason: dto.reason ?? null },
        },
      });
      return lic;
    });

    return sanitizeLicenseRecord(updated);
  }

  static async restoreLicense(id: string, adminId: string) {
    const license = await prisma.softwareLicense.findUnique({ where: { id } });
    if (!license) throw ApiError.notFound('License not found');

    if (license.expiresAt && license.expiresAt <= new Date()) {
      throw ApiError.badRequest('Cannot restore an expired license; extend expiration first');
    }

    const updated = await prisma.$transaction(async tx => {
      const lic = await tx.softwareLicense.update({
        where: { id },
        data: {
          status: StoreLicenseStatus.ACTIVE,
          revokedAt: null,
          revokeReason: null,
        },
      });
      await tx.storeOrderActivity.create({
        data: {
          orderId: license.orderId,
          action: 'LICENSE_RESTORED',
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: { licenseId: id },
        },
      });
      return lic;
    });

    return sanitizeLicenseRecord(updated);
  }

  static async extendLicense(id: string, adminId: string, dto: ExtendLicenseDto) {
    const license = await prisma.softwareLicense.findUnique({ where: { id } });
    if (!license) throw ApiError.notFound('License not found');

    const baseDate =
      license.expiresAt && license.expiresAt > new Date()
        ? license.expiresAt
        : new Date();
    const nextExpiresAt = new Date(
      baseDate.getTime() + dto.extendDays * 24 * 60 * 60 * 1000,
    );

    const updated = await prisma.$transaction(async tx => {
      const lic = await tx.softwareLicense.update({
        where: { id },
        data: {
          expiresAt: nextExpiresAt,
          ...(license.status === StoreLicenseStatus.EXPIRED
            ? { status: StoreLicenseStatus.ACTIVE }
            : {}),
        },
      });
      await tx.storeOrderActivity.create({
        data: {
          orderId: license.orderId,
          action: 'LICENSE_EXTENDED',
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: {
            licenseId: id,
            extendDays: dto.extendDays,
            newExpiresAt: nextExpiresAt.toISOString(),
            reason: dto.reason ?? null,
          },
        },
      });
      return lic;
    });

    return sanitizeLicenseRecord(updated);
  }

  static async resetActivations(
    id: string,
    adminId: string,
    dto: ResetActivationsDto,
  ) {
    const license = await prisma.softwareLicense.findUnique({ where: { id } });
    if (!license) throw ApiError.notFound('License not found');

    const now = new Date();
    const updated = await prisma.$transaction(async tx => {
      await tx.softwareLicenseActivation.updateMany({
        where: { licenseId: id, status: 'ACTIVE' },
        data: { status: 'DEACTIVATED', deactivatedAt: now },
      });
      const lic = await tx.softwareLicense.update({
        where: { id },
        data: { currentActivations: 0 },
      });
      await tx.storeOrderActivity.create({
        data: {
          orderId: license.orderId,
          action: 'LICENSE_ACTIVATIONS_RESET',
          actorId: adminId,
          actorType: 'ADMIN',
          metadata: { licenseId: id, reason: dto.reason ?? null },
        },
      });
      return lic;
    });

    return sanitizeLicenseRecord(updated);
  }
}
