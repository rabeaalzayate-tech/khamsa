import { z } from 'zod';

export const createCategorySchema = z.object({
  name: z.string().trim().min(2).max(150),
  slug: z.string().trim().min(2).max(180).optional(),
  description: z.string().trim().max(2000).optional().nullable(),
  image: z.string().trim().url().optional().nullable().or(z.literal('')),
  parentId: z.string().uuid().optional().nullable(),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().min(0).optional().default(0),
});

export const updateCategorySchema = createCategorySchema.partial();

export const listCategoryQuerySchema = z.object({
  includeInactive: z
    .enum(['true', 'false'])
    .optional()
    .transform(v => v === 'true'),
});

export type CreateCategoryDto = z.infer<typeof createCategorySchema>;
export type UpdateCategoryDto = z.infer<typeof updateCategorySchema>;
export type ListCategoryQueryDto = z.infer<typeof listCategoryQuerySchema>;
