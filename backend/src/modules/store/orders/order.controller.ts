import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { StoreOrderService } from './order.service';
import { ListAdminOrdersQueryDto } from './order.validation';
import {
  clearGuestOrderCookie,
  extractAllGuestCookieEntries,
  setGuestOrderCookie,
} from './guest-order-access.middleware';

export class StoreOrderController {
  static validateOrder = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreOrderService.validateOrder(req.body);
    return ApiResponse.success(res, result, 'Order items validated');
  });

  static checkout = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreOrderService.createCheckoutOrder(
      req.body,
      req.user?.userId,
    );

    if (!result.isDuplicateReplay && result.rawAccessToken) {
      setGuestOrderCookie(
        res,
        result.order.orderNumber,
        result.rawAccessToken,
        result.tokenExpiresAt,
      );
    }

    // Never return rawAccessToken in JSON response
    return ApiResponse.created(
      res,
      {
        order: result.order,
        whatsappNumber: result.whatsappNumber,
        isDuplicateReplay: result.isDuplicateReplay,
      },
      'Order created successfully',
    );
  });

  static getMyOrders = asyncHandler(async (req: Request, res: Response) => {
    const entries = extractAllGuestCookieEntries(req);
    const { orders, invalidOrderNumbers } =
      await StoreOrderService.listOrdersByGuestCookies(entries, req.user?.userId);

    for (const badOrderNum of invalidOrderNumbers) {
      clearGuestOrderCookie(res, badOrderNum);
    }

    return ApiResponse.success(res, orders, 'Authorized guest orders fetched');
  });

  static getAuthorizedOrder = asyncHandler(async (req: Request, res: Response) => {
    const guestOrderId = (req as Request & { guestOrderId?: string }).guestOrderId!;
    const order = await StoreOrderService.getAuthorizedCustomerOrder(guestOrderId);
    return ApiResponse.success(res, order, 'Order access verified');
  });

  static submitPaymentProof = asyncHandler(async (req: Request, res: Response) => {
    const guestOrderId = (req as Request & { guestOrderId?: string }).guestOrderId!;
    const updated = await StoreOrderService.submitPaymentProof(guestOrderId, req.body);
    return ApiResponse.success(res, updated, 'Payment proof submitted for admin review');
  });

  static claimToken = asyncHandler(async (req: Request, res: Response) => {
    const { orderNumber, rawAccessToken, tokenExpiresAt } =
      await StoreOrderService.claimGuestToken(req.body.claimCode);

    setGuestOrderCookie(res, orderNumber, rawAccessToken, tokenExpiresAt);
    return ApiResponse.success(
      res,
      { orderNumber, tokenExpiresAt },
      'Guest order access cookie set',
    );
  });

  static listAdmin = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreOrderService.listAdminOrders(
      req.query as unknown as ListAdminOrdersQueryDto,
    );
    return ApiResponse.success(res, result, 'Admin orders fetched');
  });

  static getAdminNotifications = asyncHandler(async (req: Request, res: Response) => {
    const rawLimit = Number(req.query.limit ?? 25);
    const limit = Number.isFinite(rawLimit) ? rawLimit : 25;
    const result = await StoreOrderService.getAdminOrderNotifications(limit);
    return ApiResponse.success(res, result, 'Admin order notifications fetched');
  });

  static getAdminById = asyncHandler(async (req: Request, res: Response) => {
    const order = await StoreOrderService.getAdminOrderById(String(req.params.id));
    return ApiResponse.success(res, order, 'Admin order details fetched');
  });

  static updateStatus = asyncHandler(async (req: Request, res: Response) => {
    const updated = await StoreOrderService.updateOrderStatus(
      String(req.params.id),
      req.user!.userId,
      req.body,
    );
    return ApiResponse.success(res, updated, 'Order status updated');
  });

  static updateNotes = asyncHandler(async (req: Request, res: Response) => {
    const updated = await StoreOrderService.updateInternalNotes(
      String(req.params.id),
      req.user!.userId,
      req.body.internalNotes,
    );
    return ApiResponse.success(res, updated, 'Internal notes updated');
  });

  static updateInstallation = asyncHandler(async (req: Request, res: Response) => {
    const updated = await StoreOrderService.updateInstallationStatus(
      String(req.params.id),
      String(req.params.itemId),
      req.user!.userId,
      req.body,
    );
    return ApiResponse.success(res, updated, 'Installation status updated');
  });

  static reissueToken = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreOrderService.reissueGuestToken(
      String(req.params.id),
      req.user!.userId,
      req.body ?? {},
    );
    return ApiResponse.success(res, result, 'Guest access claim issued');
  });

  static revokeToken = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreOrderService.revokeGuestToken(
      String(req.params.id),
      req.user!.userId,
      req.body ?? {},
    );
    clearGuestOrderCookie(res, result.orderNumber);
    return ApiResponse.success(res, result, 'Guest access token revoked');
  });
}
