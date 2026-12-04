import { z } from 'zod';
import { StoreCurrency, StoreQuoteStatus } from '../store.types';

export const createQuoteRequestSchema = z.object({
  productId: z.string().uuid().optional().nullable(),
  customerName: z.string().trim().min(2).max(255),
  customerEmail: z.string().trim().email().max(255),
  customerPhone: z
    .string()
    .trim()
    .min(8)
    .max(30)
    .regex(/^[+0-9\s()-]{8,30}$/, 'Invalid phone/WhatsApp number'),
  customerCountry: z.string().trim().min(2).max(100),
  requirements: z.string().trim().min(10).max(5000),
  budgetRange: z.string().trim().max(100).optional().nullable(),
});

export const listAdminQuotesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  status: z.nativeEnum(StoreQuoteStatus).optional(),
});

export const updateAdminQuoteSchema = z.object({
  status: z.nativeEnum(StoreQuoteStatus).optional(),
  quotedAmountMinor: z.coerce.number().int().nonnegative().optional().nullable(),
  quotedCurrency: z.nativeEnum(StoreCurrency).optional().nullable(),
  adminNotes: z.string().trim().max(5000).optional().nullable(),
});

export type CreateQuoteRequestDto = z.infer<typeof createQuoteRequestSchema>;
export type ListAdminQuotesQueryDto = z.infer<typeof listAdminQuotesQuerySchema>;
export type UpdateAdminQuoteDto = z.infer<typeof updateAdminQuoteSchema>;
