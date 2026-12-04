import { Router } from 'express';
import { StorePaymentController } from './payment.controller';
import { authenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import { validate, validateId } from '../../../middlewares/validate.middleware';
import { UserRole } from '../../../types/common.types';
import {
  confirmPaymentSchema,
  listPaymentsQuerySchema,
  rejectPaymentSchema,
} from './payment.validation';

const adminRouter = Router();
adminRouter.use(authenticate, authorize(UserRole.ADMIN));
adminRouter.get('/', validate({ query: listPaymentsQuerySchema }), StorePaymentController.listAdmin);
adminRouter.post(
  '/orders/:orderId/confirm',
  validateId('orderId'),
  validate({ body: confirmPaymentSchema }),
  StorePaymentController.confirm,
);
adminRouter.post(
  '/orders/:orderId/reject',
  validateId('orderId'),
  validate({ body: rejectPaymentSchema }),
  StorePaymentController.reject,
);

export const adminStorePaymentRoutes = adminRouter;
