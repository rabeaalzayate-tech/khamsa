import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { extractAllGuestCookieEntries } from '../orders/guest-order-access.middleware';
import { StoreVersionService } from './version.service';

export class StoreVersionController {
  static listPublic = asyncHandler(async (req: Request, res: Response) => {
    const versions = await StoreVersionService.listPublicVersions(
      String(req.params.productId),
    );
    return ApiResponse.success(res, versions, 'Product versions fetched');
  });

  static downloadUpdate = asyncHandler(async (req: Request, res: Response) => {
    const entries = extractAllGuestCookieEntries(req);
    const result = await StoreVersionService.getEligibleVersionDownload(
      String(req.params.productId),
      String(req.params.versionId),
      entries,
    );
    return ApiResponse.success(res, result, 'Update download URLs generated');
  });

  static publishAdmin = asyncHandler(async (req: Request, res: Response) => {
    const created = await StoreVersionService.publishVersion(
      String(req.params.productId),
      req.body,
    );
    return ApiResponse.created(res, created, 'Product version published');
  });
}
