import { Router } from 'express';
import { StoreOrderController } from './order.controller';
import { authenticate, optionalAuthenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import { validate, validateId } from '../../../middlewares/validate.middleware';
import {
  storeCheckoutLimiter,
  storeClaimLimiter,
  storeTrackingLimiter,
} from '../../../middlewares/rate-limiter.middleware';
import { UserRole } from '../../../types/common.types';
import {
  authenticateGuestOrder,
  verifyStoreCsrfOrigin,
} from './guest-order-access.middleware';
import {
  checkoutSchema,
  claimGuestTokenSchema,
  listAdminOrdersQuerySchema,
  submitPaymentProofSchema,
  tokenLifecycleSchema,
  updateInstallationStatusSchema,
  updateOrderNotesSchema,
  updateOrderStatusSchema,
  validateOrderSchema,
} from './order.validation';

const publicRouter = Router();
publicRouter.post('/validate', validate({ body: validateOrderSchema }), StoreOrderController.validateOrder);
publicRouter.post(
  '/checkout',
  storeCheckoutLimiter,
  verifyStoreCsrfOrigin,
  authenticate,
  authorize(UserRole.CUSTOMER),
  validate({ body: checkoutSchema }),
  StoreOrderController.checkout,
);
publicRouter.get(
  '/my-orders',
  storeTrackingLimiter,
  verifyStoreCsrfOrigin,
  optionalAuthenticate,
  StoreOrderController.getMyOrders,
);
publicRouter.post(
  '/claim',
  storeClaimLimiter,
  verifyStoreCsrfOrigin,
  validate({ body: claimGuestTokenSchema }),
  StoreOrderController.claimToken,
);
publicRouter.get(
  '/:orderNumber',
  storeTrackingLimiter,
  verifyStoreCsrfOrigin,
  optionalAuthenticate,
  authenticateGuestOrder,
  StoreOrderController.getAuthorizedOrder,
);
publicRouter.post(
  '/:orderNumber/verify',
  storeTrackingLimiter,
  verifyStoreCsrfOrigin,
  optionalAuthenticate,
  authenticateGuestOrder,
  StoreOrderController.getAuthorizedOrder,
);
publicRouter.post(
  '/:orderNumber/payment-proof',
  storeCheckoutLimiter,
  verifyStoreCsrfOrigin,
  optionalAuthenticate,
  authenticateGuestOrder,
  validate({ body: submitPaymentProofSchema }),
  StoreOrderController.submitPaymentProof,
);

const adminRouter = Router();
adminRouter.use(authenticate, authorize(UserRole.ADMIN));
adminRouter.get('/', validate({ query: listAdminOrdersQuerySchema }), StoreOrderController.listAdmin);
adminRouter.get('/notifications', StoreOrderController.getAdminNotifications);
adminRouter.get('/:id', validateId('id'), StoreOrderController.getAdminById);
adminRouter.patch('/:id/status', validateId('id'), validate({ body: updateOrderStatusSchema }), StoreOrderController.updateStatus);
adminRouter.post('/:id/notes', validateId('id'), validate({ body: updateOrderNotesSchema }), StoreOrderController.updateNotes);
adminRouter.patch(
  '/:id/items/:itemId/installation',
  validateId('id'),
  validateId('itemId'),
  validate({ body: updateInstallationStatusSchema }),
  StoreOrderController.updateInstallation,
);
adminRouter.post('/:id/token/reissue', validateId('id'), validate({ body: tokenLifecycleSchema }), StoreOrderController.reissueToken);
adminRouter.post('/:id/token/revoke', validateId('id'), validate({ body: tokenLifecycleSchema }), StoreOrderController.revokeToken);

export const publicStoreOrderRoutes = publicRouter;
export const adminStoreOrderRoutes = adminRouter;
