import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { StoreQuoteService } from './quote.service';
import { ListAdminQuotesQueryDto } from './quote.validation';

export class StoreQuoteController {
  static createPublic = asyncHandler(async (req: Request, res: Response) => {
    const created = await StoreQuoteService.createQuoteRequest(req.body);
    return ApiResponse.created(res, created, 'Quote request submitted successfully');
  });

  static listAdmin = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreQuoteService.listAdminQuotes(
      req.query as unknown as ListAdminQuotesQueryDto,
    );
    return ApiResponse.success(res, result, 'Quote requests fetched');
  });

  static updateAdmin = asyncHandler(async (req: Request, res: Response) => {
    const updated = await StoreQuoteService.updateAdminQuote(
      String(req.params.id),
      req.body,
    );
    return ApiResponse.success(res, updated, 'Quote request updated');
  });
}
