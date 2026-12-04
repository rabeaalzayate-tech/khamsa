import { Request, Response } from 'express';
import { asyncHandler } from '../../../utils/async-handler';
import { ApiResponse } from '../../../utils/api-response';
import { StoreAnalyticsService } from './analytics.service';
import { AnalyticsQueryDto, ExportCsvQueryDto } from './analytics.validation';

export class StoreAnalyticsController {
  static trackEvent = asyncHandler(async (req: Request, res: Response) => {
    const result = await StoreAnalyticsService.trackFunnelEvent(req.body);
    return ApiResponse.created(res, result, 'Analytics event processed');
  });

  static getOverview = asyncHandler(async (req: Request, res: Response) => {
    const data = await StoreAnalyticsService.getDashboardAndAnalytics(
      req.query as unknown as AnalyticsQueryDto,
    );
    return ApiResponse.success(res, data, 'Store analytics fetched');
  });

  static exportCsv = asyncHandler(async (req: Request, res: Response) => {
    const { filename, csv } = await StoreAnalyticsService.exportReportCsv(
      req.query as unknown as ExportCsvQueryDto,
    );
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    return res.status(200).send(`\uFEFF${csv}`);
  });
}
