import { Router } from 'express';
import { StoreDownloadController } from './download.controller';
import { authenticate, optionalAuthenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import { validate, validateId } from '../../../middlewares/validate.middleware';
import { storeDownloadLimiter } from '../../../middlewares/rate-limiter.middleware';
import { UserRole } from '../../../types/common.types';
import { privateFileUpload } from './private-upload.middleware';
import {
  authenticateGuestOrder,
  verifyStoreCsrfOrigin,
} from '../orders/guest-order-access.middleware';
import {
  extendEntitlementSchema,
  generateDownloadUrlSchema,
  listAdminDownloadsQuerySchema,
  listCustomerDownloadsSchema,
  toggleEntitlementSchema,
} from './download.validation';

const publicRouter = Router();
publicRouter.post(
  '/list',
  storeDownloadLimiter,
  verifyStoreCsrfOrigin,
  optionalAuthenticate,
  validate({ body: listCustomerDownloadsSchema }),
  authenticateGuestOrder,
  StoreDownloadController.listCustomerDownloads,
);
publicRouter.post(
  '/generate',
  storeDownloadLimiter,
  verifyStoreCsrfOrigin,
  optionalAuthenticate,
  validate({ body: generateDownloadUrlSchema }),
  authenticateGuestOrder,
  StoreDownloadController.generateDownloadUrl,
);

const adminRouter = Router();
adminRouter.use(authenticate, authorize(UserRole.ADMIN));
adminRouter.get(
  '/',
  validate({ query: listAdminDownloadsQuerySchema }),
  StoreDownloadController.listAdminEntitlements,
);
adminRouter.get(
  '/:id/history',
  validateId('id'),
  StoreDownloadController.getAdminEntitlementHistory,
);
adminRouter.post(
  '/products/:productId/files',
  validateId('productId'),
  privateFileUpload.single('file'),
  StoreDownloadController.uploadProductFile,
);
adminRouter.delete(
  '/products/:productId/files/:fileId',
  validateId('productId'),
  StoreDownloadController.deleteProductFile,
);
adminRouter.patch(
  '/:id/status',
  validateId('id'),
  validate({ body: toggleEntitlementSchema }),
  StoreDownloadController.toggleEntitlement,
);
adminRouter.patch(
  '/entitlements/:id/status',
  validateId('id'),
  validate({ body: toggleEntitlementSchema }),
  StoreDownloadController.toggleEntitlement,
);
adminRouter.post(
  '/:id/extend',
  validateId('id'),
  validate({ body: extendEntitlementSchema }),
  StoreDownloadController.extendEntitlement,
);

export const publicStoreDownloadRoutes = publicRouter;
export const adminStoreDownloadRoutes = adminRouter;
