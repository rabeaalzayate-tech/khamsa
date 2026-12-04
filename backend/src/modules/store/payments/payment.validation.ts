import { z } from 'zod';
import { StorePaymentMethod, StorePaymentStatus } from '../store.types';

export const listPaymentsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  status: z.nativeEnum(StorePaymentStatus).optional(),
  method: z.nativeEnum(StorePaymentMethod).optional(),
});

export const confirmPaymentSchema = z.object({
  reference: z.string().trim().max(255).optional(),
  notes: z.string().trim().max(1000).optional(),
});

export const rejectPaymentSchema = z.object({
  reference: z.string().trim().max(255).optional(),
  notes: z.string().trim().min(2).max(1000),
});

export type ListPaymentsQueryDto = z.infer<typeof listPaymentsQuerySchema>;
export type ConfirmPaymentDto = z.infer<typeof confirmPaymentSchema>;
export type RejectPaymentDto = z.infer<typeof rejectPaymentSchema>;
