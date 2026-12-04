import { Router } from 'express';
import { authenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import { storeCheckoutLimiter } from '../../../middlewares/rate-limiter.middleware';
import { validate, validateId } from '../../../middlewares/validate.middleware';
import { UserRole } from '../../../types/common.types';
import { verifyStoreCsrfOrigin } from '../orders/guest-order-access.middleware';
import { StoreQuoteController } from './quote.controller';
import {
  createQuoteRequestSchema,
  listAdminQuotesQuerySchema,
  updateAdminQuoteSchema,
} from './quote.validation';

const publicRouter = Router();
publicRouter.post(
  '/',
  storeCheckoutLimiter,
  verifyStoreCsrfOrigin,
  validate({ body: createQuoteRequestSchema }),
  StoreQuoteController.createPublic,
);

const adminRouter = Router();
adminRouter.use(authenticate, authorize(UserRole.ADMIN));
adminRouter.get(
  '/',
  validate({ query: listAdminQuotesQuerySchema }),
  StoreQuoteController.listAdmin,
);
adminRouter.patch(
  '/:id',
  validateId('id'),
  validate({ body: updateAdminQuoteSchema }),
  StoreQuoteController.updateAdmin,
);

export const publicStoreQuoteRoutes = publicRouter;
export const adminStoreQuoteRoutes = adminRouter;
