import { z } from 'zod';
import { StoreLicenseStatus, StoreLicenseType } from '../store.types';

export const activateLicenseSchema = z.object({
  licenseKey: z.string().trim().min(16).max(128),
  identifier: z.string().trim().min(2).max(255),
  activationType: z.enum(['DEVICE', 'DOMAIN', 'USER']).optional().default('DEVICE'),
  label: z.string().trim().max(80).optional(),
  productId: z.string().uuid().optional(),
});

export const validateLicenseSchema = z.object({
  licenseKey: z.string().trim().min(16).max(128),
  identifier: z.string().trim().min(2).max(255).optional(),
  productId: z.string().uuid().optional(),
});

export const deactivateLicenseSchema = z.object({
  licenseKey: z.string().trim().min(16).max(128),
  identifier: z.string().trim().min(2).max(255),
});

export const listAdminLicensesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  search: z.string().trim().max(120).optional(),
  status: z.nativeEnum(StoreLicenseStatus).optional(),
  productId: z.string().uuid().optional(),
  licenseType: z.nativeEnum(StoreLicenseType).optional(),
  expiringWithinDays: z.coerce.number().int().min(1).max(365).optional(),
});

export const revokeLicenseSchema = z.object({
  reason: z.string().trim().min(2).max(500).optional(),
});

export const extendLicenseSchema = z.object({
  extendDays: z.coerce.number().int().min(1).max(3650),
  reason: z.string().trim().max(500).optional(),
});

export const resetActivationsSchema = z.object({
  reason: z.string().trim().max(500).optional(),
});

export type ActivateLicenseDto = z.infer<typeof activateLicenseSchema>;
export type ValidateLicenseDto = z.infer<typeof validateLicenseSchema>;
export type DeactivateLicenseDto = z.infer<typeof deactivateLicenseSchema>;
export type ListAdminLicensesQueryDto = z.infer<typeof listAdminLicensesQuerySchema>;
export type RevokeLicenseDto = z.infer<typeof revokeLicenseSchema>;
export type ExtendLicenseDto = z.infer<typeof extendLicenseSchema>;
export type ResetActivationsDto = z.infer<typeof resetActivationsSchema>;
