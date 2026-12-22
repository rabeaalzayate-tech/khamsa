import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { StoreProductService } from './product.service';
import { ListProductsQueryDto } from './product.validation';
import { StoreProductStatus } from '../store.types';
import { scheduleCloudflarePagesRebuild } from '../../../utils/cloudflare-pages-deploy';

export class StoreProductController {
  static listPublic = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreProductService.listProducts(
      req.query as unknown as ListProductsQueryDto,
      false,
    );
    return ApiResponse.success(res, result, 'Store products fetched');
  });

  static getFeatured = asyncHandler(async (req: Request, res: Response) => {
    const limit = Math.min(Number(req.query.limit) || 6, 20);
    const items = await StoreProductService.getFeaturedProducts(limit);
    return ApiResponse.success(res, items, 'Featured products fetched');
  });

  static getBestSellers = asyncHandler(async (req: Request, res: Response) => {
    const limit = Math.min(Number(req.query.limit) || 6, 20);
    const items = await StoreProductService.getBestSellers(limit);
    return ApiResponse.success(res, items, 'Best-selling products fetched');
  });

  static getPublicBySlug = asyncHandler(async (req: Request, res: Response) => {
    const product = await StoreProductService.getPublicBySlug(String(req.params.slug));
    return ApiResponse.success(res, product, 'Store product fetched');
  });

  static listAdmin = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreProductService.listProducts(
      req.query as unknown as ListProductsQueryDto,
      true,
    );
    return ApiResponse.success(res, result, 'Admin store products fetched');
  });

  static getAdminById = asyncHandler(async (req: Request, res: Response) => {
    const product = await StoreProductService.getAdminById(String(req.params.id));
    return ApiResponse.success(res, product, 'Admin store product fetched');
  });

  static create = asyncHandler(async (req: Request, res: Response) => {
    const product = await StoreProductService.createProduct(req.body, req.user!.role);
    if (product.status === StoreProductStatus.PUBLISHED) {
      scheduleCloudflarePagesRebuild('product-published');
    }
    return ApiResponse.created(res, product, 'Store product created');
  });

  static update = asyncHandler(async (req: Request, res: Response) => {
    const product = await StoreProductService.updateProduct(
      String(req.params.id),
      req.body,
      req.user!.role,
    );
    if (product.status === StoreProductStatus.PUBLISHED || req.body.status !== undefined) {
      scheduleCloudflarePagesRebuild('product-updated');
    }
    return ApiResponse.success(res, product, 'Store product updated');
  });

  static publish = asyncHandler(async (req: Request, res: Response) => {
    const product = await StoreProductService.setPublishStatus(String(req.params.id), true);
    scheduleCloudflarePagesRebuild('product-published');
    return ApiResponse.success(res, product, 'Store product published');
  });

  static unpublish = asyncHandler(async (req: Request, res: Response) => {
    const product = await StoreProductService.setPublishStatus(String(req.params.id), false);
    scheduleCloudflarePagesRebuild('product-unpublished');
    return ApiResponse.success(res, product, 'Store product unpublished');
  });

  static remove = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreProductService.deleteProduct(String(req.params.id));
    scheduleCloudflarePagesRebuild('product-removed');
    return ApiResponse.success(res, result, 'Store product deleted/archived');
  });

  static duplicate = asyncHandler(async (req: Request, res: Response) => {
    const copy = await StoreProductService.duplicateProduct(String(req.params.id));
    return ApiResponse.created(res, copy, 'Store product duplicated');
  });

  static bulk = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreProductService.bulkUpdateProducts(req.body.ids, req.body.action);
    scheduleCloudflarePagesRebuild(`products-${req.body.action}`);
    return ApiResponse.success(res, result, 'Bulk product update applied');
  });
}
