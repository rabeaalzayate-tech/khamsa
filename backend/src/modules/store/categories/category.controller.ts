import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { StoreCategoryService } from './category.service';
import { scheduleCloudflarePagesRebuild } from '../../../utils/cloudflare-pages-deploy';

export class StoreCategoryController {
  static listPublic = asyncHandler(async (_req: Request, res: Response) => {
    const categories = await StoreCategoryService.listCategories(false);
    return ApiResponse.success(res, categories, 'Store categories fetched');
  });

  static getPublicBySlug = asyncHandler(async (req: Request, res: Response) => {
    const category = await StoreCategoryService.getCategoryBySlug(String(req.params.slug), false);
    return ApiResponse.success(res, category, 'Store category fetched');
  });

  static listAdmin = asyncHandler(async (req: Request, res: Response) => {
    const includeInactive =
      req.query.includeInactive === 'true' || req.query.includeInactive === ('true' as unknown);
    const categories = await StoreCategoryService.listCategories(Boolean(includeInactive));
    return ApiResponse.success(res, categories, 'Admin store categories fetched');
  });

  static create = asyncHandler(async (req: Request, res: Response) => {
    const category = await StoreCategoryService.createCategory(req.body);
    scheduleCloudflarePagesRebuild('store-category-created');
    return ApiResponse.created(res, category, 'Store category created');
  });

  static update = asyncHandler(async (req: Request, res: Response) => {
    const category = await StoreCategoryService.updateCategory(String(req.params.id), req.body);
    scheduleCloudflarePagesRebuild('store-category-updated');
    return ApiResponse.success(res, category, 'Store category updated');
  });

  static remove = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreCategoryService.deleteCategory(String(req.params.id));
    scheduleCloudflarePagesRebuild('store-category-deleted');
    return ApiResponse.success(res, result, 'Store category deleted');
  });
}
