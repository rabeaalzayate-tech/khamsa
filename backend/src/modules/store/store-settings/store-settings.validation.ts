import { z } from 'zod';
import { StoreCurrency } from '../store.types';

export const updateStoreSettingsSchema = z.object({
  storeName: z.string().trim().min(2).max(150).optional(),
  storeDescription: z.string().trim().max(2000).optional().nullable(),
  whatsappNumber: z
    .string()
    .trim()
    .regex(/^[0-9]{8,20}$/, 'WhatsApp number must contain 8 to 20 digits without + or spaces')
    .optional()
    .or(z.literal('')),
  defaultCurrency: z.nativeEnum(StoreCurrency).optional(),
  supportedCurrencies: z.array(z.nativeEnum(StoreCurrency)).min(1).optional(),
  storeEmail: z.string().trim().email().optional().nullable().or(z.literal('')),
  supportInfo: z.string().trim().max(2000).optional().nullable(),
  orderNumberPrefix: z
    .string()
    .trim()
    .min(2)
    .max(10)
    .regex(/^[A-Z0-9]+$/, 'Order prefix must be uppercase alphanumeric')
    .optional(),
  downloadExpiryDays: z.coerce.number().int().min(1).max(3650).optional(),
  maxDownloadAttempts: z.coerce.number().int().min(1).max(1000).optional(),
  isStoreAvailable: z.boolean().optional(),
});

export type UpdateStoreSettingsDto = z.infer<typeof updateStoreSettingsSchema>;
