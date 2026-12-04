import crypto from 'crypto';
import { Prisma } from '@prisma/client';
import { prisma } from '../../../config/prisma.config';
import { ApiError } from '../../../utils/api-error';
import { createPaginatedResult, getPaginationOptions } from '../../../utils/pagination';
import { StoreQuoteStatus } from '../store.types';
import {
  CreateQuoteRequestDto,
  ListAdminQuotesQueryDto,
  UpdateAdminQuoteDto,
} from './quote.validation';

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

    const quoteNumber = `QT-${new Date().getFullYear()}-${crypto
      .randomBytes(3)
      .toString('hex')
      .toUpperCase()}`;

    return prisma.storeQuoteRequest.create({
      data: {
        quoteNumber,
        productId: dto.productId ?? null,
        customerName: dto.customerName,
        customerEmail: dto.customerEmail.toLowerCase(),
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

    return createPaginatedResult(items, page, limit, total);
  }

  static async updateAdminQuote(id: string, dto: UpdateAdminQuoteDto) {
    const existing = await prisma.storeQuoteRequest.findUnique({ where: { id } });
    if (!existing) {
      throw ApiError.notFound('Quote request not found');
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
