import crypto from 'crypto';
import { Prisma } from '@prisma/client';
import { prisma } from '../../../config/prisma.config';
import { ApiError } from '../../../utils/api-error';
import { createPaginatedResult, getPaginationOptions } from '../../../utils/pagination';
import { StoreQuoteStatus } from '../store.types';
import { quoteNotificationService } from './quote-notification.service';
import {
  CreateQuoteRequestDto,
  ListAdminQuotesQueryDto,
  UpdateAdminQuoteDto,
} from './quote.validation';

const ALLOWED_STATUS_TRANSITIONS: Record<StoreQuoteStatus, StoreQuoteStatus[]> = {
  [StoreQuoteStatus.PENDING]: [
    StoreQuoteStatus.REVIEWED,
    StoreQuoteStatus.QUOTED,
    StoreQuoteStatus.ACCEPTED,
    StoreQuoteStatus.REJECTED,
  ],
  [StoreQuoteStatus.REVIEWED]: [
    StoreQuoteStatus.QUOTED,
    StoreQuoteStatus.ACCEPTED,
    StoreQuoteStatus.REJECTED,
  ],
  [StoreQuoteStatus.QUOTED]: [
    StoreQuoteStatus.ACCEPTED,
    StoreQuoteStatus.REJECTED,
    StoreQuoteStatus.CONVERTED,
  ],
  [StoreQuoteStatus.ACCEPTED]: [
    StoreQuoteStatus.CONVERTED,
    StoreQuoteStatus.REJECTED,
  ],
  [StoreQuoteStatus.REJECTED]: [],
  [StoreQuoteStatus.CONVERTED]: [],
};

export class StoreQuoteService {
  static async createQuoteRequest(dto: CreateQuoteRequestDto) {
    if (dto.productId) {
      const product = await prisma.storeProduct.findUnique({
        where: { id: dto.productId },
        select: { id: true },
      });
      if (!product) {
        throw ApiError.badRequest('Selected product does not exist');
      }
    }

    const normalizedEmail = dto.customerEmail.toLowerCase();

    // Idempotent duplicate-submission guard (60-second window for identical email + requirements)
    const duplicateWindowStart = new Date(Date.now() - 60 * 1000);
    const existingCandidates = await prisma.storeQuoteRequest.findMany({
      where: {
        customerEmail: normalizedEmail,
        requirements: dto.requirements,
        status: StoreQuoteStatus.PENDING,
        createdAt: { gte: duplicateWindowStart },
      },
      take: 1,
      include: {
        product: { select: { id: true, name: true, slug: true } },
      },
    });
    const existingDuplicate = existingCandidates.find(
      q =>
        q.customerEmail === normalizedEmail &&
        q.requirements === dto.requirements &&
        q.status === StoreQuoteStatus.PENDING &&
        new Date(q.createdAt).getTime() >= duplicateWindowStart.getTime(),
    );
    if (existingDuplicate) {
      return existingDuplicate;
    }

    const quoteNumber = `QT-${new Date().getFullYear()}-${crypto
      .randomBytes(3)
      .toString('hex')
      .toUpperCase()}`;

    const created = await prisma.storeQuoteRequest.create({
      data: {
        quoteNumber,
        productId: dto.productId ?? null,
        customerName: dto.customerName,
        customerEmail: normalizedEmail,
        customerPhone: dto.customerPhone,
        customerCountry: dto.customerCountry,
        requirements: dto.requirements,
        budgetRange: dto.budgetRange ?? null,
        status: StoreQuoteStatus.PENDING,
      },
      include: {
        product: { select: { id: true, name: true, slug: true } },
      },
    });

    // Fire retry-safe, duplicate-protected admin notification asynchronously
    void quoteNotificationService.notifyNewQuote({
      quoteNumber: created.quoteNumber,
      customerName: created.customerName,
      customerEmail: created.customerEmail,
      customerPhone: created.customerPhone,
      customerCountry: created.customerCountry,
      budgetRange: created.budgetRange,
      requirements: created.requirements,
      productName: created.product?.name ?? null,
      createdAt: created.createdAt,
    });

    return created;
  }

  static async listAdminQuotes(query: ListAdminQuotesQueryDto) {
    const { page, limit, skip } = getPaginationOptions({
      page: query.page,
      limit: query.limit,
    });

    const where: Prisma.StoreQuoteRequestWhereInput = {};
    if (query.status) where.status = query.status;

    const [items, total] = await Promise.all([
      prisma.storeQuoteRequest.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          product: { select: { id: true, name: true, slug: true } },
        },
      }),
      prisma.storeQuoteRequest.count({ where }),
    ]);

    return createPaginatedResult(items, total, page, limit);
  }

  static async updateAdminQuote(id: string, dto: UpdateAdminQuoteDto) {
    const existing = await prisma.storeQuoteRequest.findUnique({ where: { id } });
    if (!existing) {
      throw ApiError.notFound('Quote request not found');
    }

    if (dto.status !== undefined && dto.status !== existing.status) {
      const currentStatus = existing.status as StoreQuoteStatus;
      const allowedNext = ALLOWED_STATUS_TRANSITIONS[currentStatus] ?? [];
      if (!allowedNext.includes(dto.status)) {
        throw ApiError.badRequest(
          `Invalid quote status transition from ${currentStatus} to ${dto.status}`,
        );
      }
    }

    return prisma.storeQuoteRequest.update({
      where: { id },
      data: {
        ...(dto.status !== undefined ? { status: dto.status } : {}),
        ...(dto.quotedAmountMinor !== undefined
          ? { quotedAmountMinor: dto.quotedAmountMinor }
          : {}),
        ...(dto.quotedCurrency !== undefined
          ? { quotedCurrency: dto.quotedCurrency }
          : {}),
        ...(dto.adminNotes !== undefined ? { adminNotes: dto.adminNotes } : {}),
      },
      include: {
        product: { select: { id: true, name: true, slug: true } },
      },
    });
  }
}
