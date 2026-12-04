import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { StoreCustomerService } from './customer.service';

export class StoreCustomerController {
  static list = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreCustomerService.listCustomers({
      page: req.query.page ? Number(req.query.page) : 1,
      limit: req.query.limit ? Number(req.query.limit) : 20,
      search: typeof req.query.search === 'string' ? req.query.search : undefined,
    });
    return ApiResponse.success(res, result, 'Store customers fetched');
  });

  static getDetail = asyncHandler(async (req: Request, res: Response) => {
    const detail = await StoreCustomerService.getCustomerDetail(String(req.params.email));
    return ApiResponse.success(res, detail, 'Customer details fetched');
  });
}
