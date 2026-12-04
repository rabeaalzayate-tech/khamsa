import { Router } from 'express';
import { StoreCategoryController } from './category.controller';
import { authenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import { validate, validateId } from '../../../middlewares/validate.middleware';
import { UserRole } from '../../../types/common.types';
import {
  createCategorySchema,
  updateCategorySchema,
  listCategoryQuerySchema,
} from './category.validation';

const publicRouter = Router();
publicRouter.get('/', StoreCategoryController.listPublic);
publicRouter.get('/:slug', StoreCategoryController.getPublicBySlug);

const adminRouter = Router();
adminRouter.use(authenticate);
adminRouter.get('/', authorize(UserRole.ADMIN, UserRole.EDITOR), validate({ query: listCategoryQuerySchema }), StoreCategoryController.listAdmin);
adminRouter.post('/', authorize(UserRole.ADMIN, UserRole.EDITOR), validate({ body: createCategorySchema }), StoreCategoryController.create);
adminRouter.patch('/:id', authorize(UserRole.ADMIN, UserRole.EDITOR), validateId('id'), validate({ body: updateCategorySchema }), StoreCategoryController.update);
adminRouter.delete('/:id', authorize(UserRole.ADMIN), validateId('id'), StoreCategoryController.remove);

export const publicStoreCategoryRoutes = publicRouter;
export const adminStoreCategoryRoutes = adminRouter;
