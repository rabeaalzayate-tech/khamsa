import { prisma } from '../../../config/prisma.config';
import { ApiError } from '../../../utils/api-error';
import { getUniqueStoreSlug } from '../store-slug.util';
import { CreateCategoryDto, UpdateCategoryDto } from './category.validation';

export class StoreCategoryService {
  static async createCategory(data: CreateCategoryDto) {
    if (data.parentId) {
      const parent = await prisma.storeCategory.findUnique({
        where: { id: data.parentId },
        select: { id: true },
      });
      if (!parent) {
        throw ApiError.badRequest('Parent category not found');
      }
    }

    const slug = await getUniqueStoreSlug('category', data.name, data.slug);

    return prisma.storeCategory.create({
      data: {
        name: data.name,
        slug,
        description: data.description || null,
        image: data.image || null,
        parentId: data.parentId || null,
        isActive: data.isActive ?? true,
        sortOrder: data.sortOrder ?? 0,
      },
      include: {
        _count: {
          select: { products: true },
        },
      },
    });
  }

  static async updateCategory(id: string, data: UpdateCategoryDto) {
    const existing = await prisma.storeCategory.findUnique({ where: { id } });
    if (!existing) {
      throw ApiError.notFound('Store category not found');
    }

    if (data.parentId) {
      if (data.parentId === id) {
        throw ApiError.badRequest('A category cannot be its own parent');
      }
      const parent = await prisma.storeCategory.findUnique({
        where: { id: data.parentId },
        select: { id: true },
      });
      if (!parent) {
        throw ApiError.badRequest('Parent category not found');
      }
    }

    let slug = existing.slug;
    if (data.slug || (data.name && data.name !== existing.name)) {
      slug = await getUniqueStoreSlug(
        'category',
        data.name ?? existing.name,
        data.slug,
        id,
      );
    }

    return prisma.storeCategory.update({
      where: { id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        slug,
        ...(data.description !== undefined ? { description: data.description || null } : {}),
        ...(data.image !== undefined ? { image: data.image || null } : {}),
        ...(data.parentId !== undefined ? { parentId: data.parentId || null } : {}),
        ...(data.isActive !== undefined ? { isActive: data.isActive } : {}),
        ...(data.sortOrder !== undefined ? { sortOrder: data.sortOrder } : {}),
      },
      include: {
        _count: {
          select: { products: true },
        },
      },
    });
  }

  static async deleteCategory(id: string) {
    const category = await prisma.storeCategory.findUnique({
      where: { id },
      include: {
        _count: {
          select: { products: true, children: true },
        },
      },
    });

    if (!category) {
      throw ApiError.notFound('Store category not found');
    }

    if (category._count.products > 0) {
      throw ApiError.conflict(
        'Cannot delete category while products are associated with it. Reassign or remove products first.',
      );
    }

    if (category._count.children > 0) {
      throw ApiError.conflict(
        'Cannot delete category that has child subcategories.',
      );
    }

    await prisma.storeCategory.delete({ where: { id } });
    return { deleted: true, id };
  }

  static async listCategories(includeInactive = false) {
    return prisma.storeCategory.findMany({
      where: includeInactive ? {} : { isActive: true },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      include: {
        _count: {
          select: {
            products: includeInactive
              ? true
              : { where: { status: 'PUBLISHED' } },
          },
        },
      },
    });
  }

  static async getCategoryBySlug(slug: string, includeInactive = false) {
    const category = await prisma.storeCategory.findUnique({
      where: { slug },
      include: {
        _count: {
          select: { products: { where: { status: 'PUBLISHED' } } },
        },
      },
    });

    if (!category || (!includeInactive && !category.isActive)) {
      throw ApiError.notFound('Store category not found');
    }

    return category;
  }
}
