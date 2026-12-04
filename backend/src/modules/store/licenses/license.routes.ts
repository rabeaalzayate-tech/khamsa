import { Router } from 'express';
import { authenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import {
  storeLicenseLimiter,
  storeTrackingLimiter,
} from '../../../middlewares/rate-limiter.middleware';
import { validate, validateId } from '../../../middlewares/validate.middleware';
import { UserRole } from '../../../types/common.types';
import { verifyStoreCsrfOrigin } from '../orders/guest-order-access.middleware';
import { StoreLicenseController } from './license.controller';
import {
  activateLicenseSchema,
  deactivateLicenseSchema,
  extendLicenseSchema,
  listAdminLicensesQuerySchema,
  resetActivationsSchema,
  revokeLicenseSchema,
  validateLicenseSchema,
} from './license.validation';

const publicRouter = Router();
publicRouter.post(
  '/activate',
  storeLicenseLimiter,
  validate({ body: activateLicenseSchema }),
  StoreLicenseController.activate,
);
publicRouter.post(
  '/validate',
  storeLicenseLimiter,
  validate({ body: validateLicenseSchema }),
  StoreLicenseController.validate,
);
publicRouter.post(
  '/deactivate',
  storeLicenseLimiter,
  validate({ body: deactivateLicenseSchema }),
  StoreLicenseController.deactivate,
);
publicRouter.get(
  '/my-licenses',
  storeTrackingLimiter,
  verifyStoreCsrfOrigin,
  StoreLicenseController.listCustomerLicenses,
);
publicRouter.post(
  '/:id/rotate-key',
  storeLicenseLimiter,
  verifyStoreCsrfOrigin,
  validateId('id'),
  StoreLicenseController.rotateCustomerKey,
);

const adminRouter = Router();
adminRouter.use(authenticate, authorize(UserRole.ADMIN));
adminRouter.get(
  '/',
  validate({ query: listAdminLicensesQuerySchema }),
  StoreLicenseController.listAdmin,
);
adminRouter.get('/:id', validateId('id'), StoreLicenseController.getAdminById);
adminRouter.post(
  '/:id/revoke',
  validateId('id'),
  validate({ body: revokeLicenseSchema }),
  StoreLicenseController.revoke,
);
adminRouter.post('/:id/restore', validateId('id'), StoreLicenseController.restore);
adminRouter.post(
  '/:id/extend',
  validateId('id'),
  validate({ body: extendLicenseSchema }),
  StoreLicenseController.extend,
);
adminRouter.post(
  '/:id/reset-activations',
  validateId('id'),
  validate({ body: resetActivationsSchema }),
  StoreLicenseController.resetActivations,
);

export const publicStoreLicenseRoutes = publicRouter;
export const adminStoreLicenseRoutes = adminRouter;
