import { Router } from 'express';
import { StoreProductController } from './product.controller';
import { authenticate } from '../../../middlewares/auth.middleware';
import { authorize } from '../../../middlewares/role.middleware';
import { validate, validateId } from '../../../middlewares/validate.middleware';
import { UserRole } from '../../../types/common.types';
import {
  bulkProductsSchema,
  createProductSchema,
  listProductsQuerySchema,
  updateProductSchema,
} from './product.validation';

const publicRouter = Router();
publicRouter.get('/', validate({ query: listProductsQuerySchema }), StoreProductController.listPublic);
publicRouter.get('/featured', StoreProductController.getFeatured);
publicRouter.get('/best-sellers', StoreProductController.getBestSellers);
publicRouter.get('/:slug', StoreProductController.getPublicBySlug);

const adminRouter = Router();
adminRouter.use(authenticate);
adminRouter.get('/', authorize(UserRole.ADMIN, UserRole.EDITOR), validate({ query: listProductsQuerySchema }), StoreProductController.listAdmin);
adminRouter.post('/', authorize(UserRole.ADMIN, UserRole.EDITOR), validate({ body: createProductSchema }), StoreProductController.create);
adminRouter.post('/bulk', authorize(UserRole.ADMIN), validate({ body: bulkProductsSchema }), StoreProductController.bulk);
adminRouter.get('/:id', authorize(UserRole.ADMIN, UserRole.EDITOR), validateId('id'), StoreProductController.getAdminById);
adminRouter.patch('/:id', authorize(UserRole.ADMIN, UserRole.EDITOR), validateId('id'), validate({ body: updateProductSchema }), StoreProductController.update);
adminRouter.post('/:id/duplicate', authorize(UserRole.ADMIN, UserRole.EDITOR), validateId('id'), StoreProductController.duplicate);
adminRouter.patch('/:id/publish', authorize(UserRole.ADMIN), validateId('id'), StoreProductController.publish);
adminRouter.patch('/:id/unpublish', authorize(UserRole.ADMIN), validateId('id'), StoreProductController.unpublish);
adminRouter.delete('/:id', authorize(UserRole.ADMIN), validateId('id'), StoreProductController.remove);

export const publicStoreProductRoutes = publicRouter;
export const adminStoreProductRoutes = adminRouter;
