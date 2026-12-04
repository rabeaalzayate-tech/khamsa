import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { ApiError } from '../../../utils/api-error';
import { StoreDownloadService } from './download.service';
import { ListAdminDownloadsQueryDto } from './download.validation';

export class StoreDownloadController {
  static uploadProductFile = asyncHandler(async (req: Request, res: Response) => {
    if (!req.file) {
      throw ApiError.badRequest('Digital file is required');
    }
    const version =
      typeof req.body?.version === 'string' ? req.body.version : undefined;
    const meta = await StoreDownloadService.uploadProductDigitalFile(
      String(req.params.productId),
      req.file,
      version,
    );
    return ApiResponse.created(res, meta, 'Private digital file uploaded');
  });

  static deleteProductFile = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreDownloadService.deleteProductDigitalFile(
      String(req.params.productId),
      String(req.params.fileId),
    );
    return ApiResponse.success(res, result, 'Private digital file deleted');
  });

  static listCustomerDownloads = asyncHandler(async (req: Request, res: Response) => {
    const guestOrderId = (req as Request & { guestOrderId?: string }).guestOrderId!;
    const downloads = await StoreDownloadService.listCustomerDownloads(guestOrderId);
    return ApiResponse.success(res, downloads, 'Authorized downloads fetched');
  });

  static generateDownloadUrl = asyncHandler(async (req: Request, res: Response) => {
    const guestOrderId = (req as Request & { guestOrderId?: string }).guestOrderId!;
    const result = await StoreDownloadService.generateAuthorizedDownloadUrl(
      guestOrderId,
      req.body,
    );
    return ApiResponse.success(res, result, 'Signed download URL generated');
  });

  static toggleEntitlement = asyncHandler(async (req: Request, res: Response) => {
    const updated = await StoreDownloadService.setEntitlementStatus(
      String(req.params.id),
      req.user!.userId,
      req.body,
    );
    return ApiResponse.success(res, updated, 'Download entitlement updated');
  });

  static extendEntitlement = asyncHandler(async (req: Request, res: Response) => {
    const updated = await StoreDownloadService.extendEntitlement(
      String(req.params.id),
      req.user!.userId,
      req.body,
    );
    return ApiResponse.success(res, updated, 'Download entitlement extended');
  });

  static listAdminEntitlements = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreDownloadService.listAdminEntitlements(
      req.query as unknown as ListAdminDownloadsQueryDto,
    );
    return ApiResponse.success(res, result, 'Admin download entitlements fetched');
  });

  static getAdminEntitlementHistory = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreDownloadService.getAdminEntitlementHistory(
      String(req.params.id),
    );
    return ApiResponse.success(res, result, 'Entitlement history fetched');
  });
}
