import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { StoreSettingsService } from './store-settings.service';

export class StoreSettingsController {
  static getPublic = asyncHandler(async (_req: Request, res: Response) => {
    const settings = await StoreSettingsService.getPublicSettings();
    return ApiResponse.success(res, settings, 'Public store settings fetched');
  });

  static getAdmin = asyncHandler(async (_req: Request, res: Response) => {
    const settings = await StoreSettingsService.getOrCreateSettings();
    return ApiResponse.success(res, settings, 'Admin store settings fetched');
  });

  static update = asyncHandler(async (req: Request, res: Response) => {
    const settings = await StoreSettingsService.updateSettings(req.body);
    return ApiResponse.success(res, settings, 'Store settings updated');
  });
}
