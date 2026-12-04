import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { StorePaymentService } from './payment.service';
import { ListPaymentsQueryDto } from './payment.validation';

export class StorePaymentController {
  static listAdmin = asyncHandler(async (req: Request, res: Response) => {
    const result = await StorePaymentService.listPayments(
      req.query as unknown as ListPaymentsQueryDto,
    );
    return ApiResponse.success(res, result, 'Store payments fetched');
  });

  static confirm = asyncHandler(async (req: Request, res: Response) => {
    const updated = await StorePaymentService.confirmPayment(
      String(req.params.orderId),
      req.user!.userId,
      req.body,
    );
    return ApiResponse.success(res, updated, 'Payment confirmed and downloads provisioned');
  });

  static reject = asyncHandler(async (req: Request, res: Response) => {
    const updated = await StorePaymentService.rejectPayment(
      String(req.params.orderId),
      req.user!.userId,
      req.body,
    );
    return ApiResponse.success(res, updated, 'Payment rejected');
  });
}
