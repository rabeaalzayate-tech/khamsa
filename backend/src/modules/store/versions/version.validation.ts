import { z } from 'zod';

export const publishVersionSchema = z.object({
  version: z.string().trim().min(1).max(50),
  releaseNotes: z.string().trim().max(5000).optional().nullable(),
  changelog: z.array(z.string().trim().min(1).max(500)).min(1),
  minimumRequirements: z.array(z.string().trim().min(1).max(300)).optional().nullable(),
  isPaidUpdate: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  useProductDigitalFiles: z.boolean().optional().default(true),
});

export type PublishVersionDto = z.infer<typeof publishVersionSchema>;
