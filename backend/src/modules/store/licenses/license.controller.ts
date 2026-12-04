import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { extractAllGuestCookieEntries } from '../orders/guest-order-access.middleware';
import { StoreLicenseService } from './license.service';
import { ListAdminLicensesQueryDto } from './license.validation';

export class StoreLicenseController {
  static activate = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreLicenseService.activateLicense(req.body);
    return ApiResponse.success(res, result, 'License activated');
  });

  static validate = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreLicenseService.validateLicense(req.body);
    return ApiResponse.success(res, result, 'License validated');
  });

  static deactivate = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreLicenseService.deactivateLicense(req.body);
    return ApiResponse.success(res, result, 'License deactivated');
  });

  static listCustomerLicenses = asyncHandler(async (req: Request, res: Response) => {
    const entries = extractAllGuestCookieEntries(req);
    const result = await StoreLicenseService.listCustomerLicenses(entries);
    return ApiResponse.success(res, result, 'Customer licenses fetched');
  });

  static rotateCustomerKey = asyncHandler(async (req: Request, res: Response) => {
    const entries = extractAllGuestCookieEntries(req);
    const result = await StoreLicenseService.rotateCustomerLicenseKey(
      String(req.params.id),
      entries,
    );
    return ApiResponse.success(res, result, 'License key rotated');
  });

  static listAdmin = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreLicenseService.listAdminLicenses(
      req.query as unknown as ListAdminLicensesQueryDto,
    );
    return ApiResponse.success(res, result, 'Admin licenses fetched');
  });

  static getAdminById = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreLicenseService.getAdminLicenseById(
      String(req.params.id),
    );
    return ApiResponse.success(res, result, 'Admin license details fetched');
  });

  static revoke = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreLicenseService.revokeLicense(
      String(req.params.id),
      req.user!.userId,
      req.body ?? {},
    );
    return ApiResponse.success(res, result, 'License revoked');
  });

  static restore = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreLicenseService.restoreLicense(
      String(req.params.id),
      req.user!.userId,
    );
    return ApiResponse.success(res, result, 'License restored');
  });

  static extend = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreLicenseService.extendLicense(
      String(req.params.id),
      req.user!.userId,
      req.body,
    );
    return ApiResponse.success(res, result, 'License expiration extended');
  });

  static resetActivations = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreLicenseService.resetActivations(
      String(req.params.id),
      req.user!.userId,
      req.body ?? {},
    );
    return ApiResponse.success(res, result, 'License activations reset');
  });
}
