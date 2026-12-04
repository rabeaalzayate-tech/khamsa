import { Router } from 'express';
import { StoreCustomerController } from './customer.controller';
import { authenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import { UserRole } from '../../../types/common.types';

const adminRouter = Router();
adminRouter.use(authenticate, authorize(UserRole.ADMIN));
adminRouter.get('/', StoreCustomerController.list);
adminRouter.get('/:email', StoreCustomerController.getDetail);

export const adminStoreCustomerRoutes = adminRouter;
