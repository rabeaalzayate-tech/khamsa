import { z } from 'zod';

export const listCustomerDownloadsSchema = z.object({
  orderNumber: z.string().trim().min(4).max(50),
});

export const generateDownloadUrlSchema = z.object({
  orderNumber: z.string().trim().min(4).max(50),
  productId: z.string().uuid(),
  fileId: z.string().min(1),
});

export const toggleEntitlementSchema = z.object({
  isActive: z.boolean(),
  reason: z.string().trim().max(500).optional(),
});

export const extendEntitlementSchema = z.object({
  extendDays: z.coerce.number().int().min(0).max(3650).optional(),
  newDownloadLimit: z.coerce.number().int().min(-1).max(10000).optional(),
  reason: z.string().trim().max(500).optional(),
});

export const listAdminDownloadsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  search: z.string().trim().max(120).optional(),
  status: z.enum(['active', 'expired', 'revoked', 'exhausted']).optional(),
  productId: z.string().uuid().optional(),
});

export type ListCustomerDownloadsDto = z.infer<typeof listCustomerDownloadsSchema>;
export type GenerateDownloadUrlDto = z.infer<typeof generateDownloadUrlSchema>;
export type ToggleEntitlementDto = z.infer<typeof toggleEntitlementSchema>;
export type ExtendEntitlementDto = z.infer<typeof extendEntitlementSchema>;
export type ListAdminDownloadsQueryDto = z.infer<typeof listAdminDownloadsQuerySchema>;
