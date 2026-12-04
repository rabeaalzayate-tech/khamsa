import { Router } from 'express';
import { StoreAnalyticsController } from './analytics.controller';
import { authenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import { validate } from '../../../middlewares/validate.middleware';
import { storeAnalyticsLimiter } from '../../../middlewares/rate-limiter.middleware';
import { UserRole } from '../../../types/common.types';
import {
  analyticsQuerySchema,
  exportCsvQuerySchema,
  trackFunnelEventSchema,
} from './analytics.validation';

const publicRouter = Router();
publicRouter.post(
  '/events',
  storeAnalyticsLimiter,
  validate({ body: trackFunnelEventSchema }),
  StoreAnalyticsController.trackEvent,
);

const adminRouter = Router();
adminRouter.use(authenticate, authorize(UserRole.ADMIN));
adminRouter.get('/', validate({ query: analyticsQuerySchema }), StoreAnalyticsController.getOverview);
adminRouter.get('/export-csv', validate({ query: exportCsvQuerySchema }), StoreAnalyticsController.exportCsv);

export const publicStoreAnalyticsRoutes = publicRouter;
export const adminStoreAnalyticsRoutes = adminRouter;
