import { Router } from 'express';
import { authenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import { storeDownloadLimiter } from '../../../middlewares/rate-limiter.middleware';
import { validate, validateId } from '../../../middlewares/validate.middleware';
import { UserRole } from '../../../types/common.types';
import { verifyStoreCsrfOrigin } from '../orders/guest-order-access.middleware';
import { StoreVersionController } from './version.controller';
import { publishVersionSchema } from './version.validation';

const publicRouter = Router();
publicRouter.get(
  '/product/:productId',
  validateId('productId'),
  StoreVersionController.listPublic,
);
publicRouter.post(
  '/product/:productId/:versionId/download',
  storeDownloadLimiter,
  verifyStoreCsrfOrigin,
  validateId('productId'),
  validateId('versionId'),
  StoreVersionController.downloadUpdate,
);

const adminRouter = Router();
adminRouter.use(authenticate, authorize(UserRole.ADMIN));
adminRouter.post(
  '/product/:productId',
  validateId('productId'),
  validate({ body: publishVersionSchema }),
  StoreVersionController.publishAdmin,
);

export const publicStoreVersionRoutes = publicRouter;
export const adminStoreVersionRoutes = adminRouter;
