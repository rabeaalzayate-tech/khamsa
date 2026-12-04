import { z } from 'zod';
import {
  StoreCurrency,
  StoreDeliveryType,
  StoreInstallationStatus,
  StoreOrderStatus,
  StorePaymentMethod,
  StorePaymentStatus,
} from '../store.types';

export const checkoutItemSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.coerce.number().int().min(1).max(100).default(1),
  deliveryType: z.nativeEnum(StoreDeliveryType).optional(),
});

export const validateOrderSchema = z.object({
  items: z.array(checkoutItemSchema).min(1, 'At least one product is required'),
});

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2).max(255),
  customerEmail: z.string().trim().email().max(255),
  customerPhone: z
    .string()
    .trim()
    .min(8)
    .max(30)
    .regex(/^[+0-9\s()-]{8,30}$/, 'Invalid phone/WhatsApp number'),
  customerCountry: z.string().trim().min(2).max(100),
  notes: z.string().trim().max(2000).optional().nullable(),
  paymentMethod: z
    .nativeEnum(StorePaymentMethod)
    .optional()
    .default(StorePaymentMethod.WHATSAPP),
  idempotencyKey: z.string().trim().min(8).max(120).optional(),
  analyticsSessionId: z
    .string()
    .trim()
    .min(8)
    .max(100)
    .regex(/^[a-zA-Z0-9_-]+$/)
    .optional(),
  items: z.array(checkoutItemSchema).min(1, 'Cart cannot be empty'),
});

export const listAdminOrdersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  search: z.string().trim().max(120).optional(),
  currency: z.nativeEnum(StoreCurrency).optional(),
  orderStatus: z.nativeEnum(StoreOrderStatus).optional(),
  paymentStatus: z.nativeEnum(StorePaymentStatus).optional(),
  paymentMethod: z.nativeEnum(StorePaymentMethod).optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
});

export const submitPaymentProofSchema = z.object({
  paymentMethod: z.nativeEnum(StorePaymentMethod).optional(),
  reference: z
    .string()
    .trim()
    .min(3, 'Payment reference must be at least 3 characters')
    .max(255),
  notes: z.string().trim().max(1000).optional().nullable(),
});

export const updateOrderStatusSchema = z.object({
  orderStatus: z.nativeEnum(StoreOrderStatus),
  notes: z.string().trim().max(1000).optional(),
});

export const updateOrderNotesSchema = z.object({
  internalNotes: z.string().trim().max(5000),
});

export const updateInstallationStatusSchema = z.object({
  installationStatus: z.nativeEnum(StoreInstallationStatus),
  installationNotes: z.string().trim().max(1000).optional().nullable(),
});

export const tokenLifecycleSchema = z.object({
  reason: z.string().trim().max(500).optional(),
  expiryDays: z.coerce.number().int().min(1).max(3650).optional(),
  claimExpiryMinutes: z.coerce.number().int().min(5).max(10080).optional(),
});

export const claimGuestTokenSchema = z.object({
  claimCode: z
    .string()
    .trim()
    .min(20)
    .max(128)
    .regex(/^[A-Za-z0-9_-]+$/, 'Invalid claim code format'),
});

export type CheckoutDto = z.infer<typeof checkoutSchema>;
export type ValidateOrderDto = z.infer<typeof validateOrderSchema>;
export type ListAdminOrdersQueryDto = z.infer<typeof listAdminOrdersQuerySchema>;
export type UpdateOrderStatusDto = z.infer<typeof updateOrderStatusSchema>;
export type UpdateOrderNotesDto = z.infer<typeof updateOrderNotesSchema>;
export type UpdateInstallationStatusDto = z.infer<typeof updateInstallationStatusSchema>;
export type TokenLifecycleDto = z.infer<typeof tokenLifecycleSchema>;
export type SubmitPaymentProofDto = z.infer<typeof submitPaymentProofSchema>;
