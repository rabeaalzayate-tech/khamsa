import { z } from 'zod';
import { StoreCurrency } from '../store.types';

export const analyticsQuerySchema = z.object({
  period: z
    .enum([
      'today',
      '7d',
      '30d',
      '90d',
      'this_month',
      'prev_month',
      'year',
      'all',
      'custom',
    ])
    .optional()
    .default('30d'),
  currency: z.enum(['ALL', 'EGP', 'USD']).optional().default('ALL'),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
});

export const exportCsvQuerySchema = analyticsQuerySchema.extend({
  report: z
    .enum(['revenue', 'orders', 'products', 'customers', 'downloads'])
    .optional()
    .default('orders'),
});

// Public endpoint only accepts pre-purchase client funnel events.
// ORDER_CREATED & PAYMENT_CONFIRMED are strictly backend-only.
export const trackFunnelEventSchema = z.object({
  eventType: z.enum(['PRODUCT_VIEW', 'ADD_TO_CART', 'CHECKOUT_STARTED']),
  productId: z.string().uuid().optional().nullable(),
  sessionId: z
    .string()
    .trim()
    .min(8)
    .max(100)
    .regex(/^[a-zA-Z0-9_-]+$/, 'Invalid sessionId format'),
  currency: z.nativeEnum(StoreCurrency).optional().nullable(),
});

export type AnalyticsQueryDto = z.infer<typeof analyticsQuerySchema>;
export type ExportCsvQueryDto = z.infer<typeof exportCsvQuerySchema>;
export type TrackFunnelEventDto = z.infer<typeof trackFunnelEventSchema>;
