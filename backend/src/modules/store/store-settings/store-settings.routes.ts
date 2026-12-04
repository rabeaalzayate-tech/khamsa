import { Router } from 'express';
import { StoreSettingsController } from './store-settings.controller';
import { authenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import { validate } from '../../../middlewares/validate.middleware';
import { UserRole } from '../../../types/common.types';
import { updateStoreSettingsSchema } from './store-settings.validation';

const publicRouter = Router();
publicRouter.get('/', StoreSettingsController.getPublic);

const adminRouter = Router();
adminRouter.use(authenticate, authorize(UserRole.ADMIN));
adminRouter.get('/', StoreSettingsController.getAdmin);
adminRouter.patch('/', validate({ body: updateStoreSettingsSchema }), StoreSettingsController.update);

export const publicStoreSettingsRoutes = publicRouter;
export const adminStoreSettingsRoutes = adminRouter;
