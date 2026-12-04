import { prisma } from '../../config/prisma.config';
import { generateSlug } from '../../utils/slug.util';

export const getUniqueStoreSlug = async (
  model: 'category' | 'product',
  name: string,
  customSlug?: string,
  excludeId?: string,
): Promise<string> => {
  const baseSlug = customSlug ? generateSlug(customSlug) : generateSlug(name);
  let uniqueSlug = baseSlug;
  let counter = 1;

  while (true) {
    const existing =
      model === 'category'
        ? await prisma.storeCategory.findFirst({
            where: {
              slug: uniqueSlug,
              ...(excludeId ? { id: { not: excludeId } } : {}),
            },
            select: { id: true },
          })
        : await prisma.storeProduct.findFirst({
            where: {
              slug: uniqueSlug,
              ...(excludeId ? { id: { not: excludeId } } : {}),
            },
            select: { id: true },
          });

    if (!existing) {
      break;
    }

    uniqueSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  return uniqueSlug;
};
