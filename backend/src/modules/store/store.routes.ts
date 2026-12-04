import { Router } from 'express';
import {
  publicStoreCategoryRoutes,
  adminStoreCategoryRoutes,
} from './categories/category.routes';
import {
  publicStoreProductRoutes,
  adminStoreProductRoutes,
} from './products/product.routes';
import {
  publicStoreOrderRoutes,
  adminStoreOrderRoutes,
} from './orders/order.routes';
import { adminStorePaymentRoutes } from './payments/payment.routes';
import {
  publicStoreDownloadRoutes,
  adminStoreDownloadRoutes,
} from './downloads/download.routes';
import {
  publicStoreSettingsRoutes,
  adminStoreSettingsRoutes,
} from './store-settings/store-settings.routes';
import {
  publicStoreAnalyticsRoutes,
  adminStoreAnalyticsRoutes,
} from './analytics/analytics.routes';
import { adminStoreCustomerRoutes } from './customers/customer.routes';
import {
  publicStoreLicenseRoutes,
  adminStoreLicenseRoutes,
} from './licenses/license.routes';
import {
  publicStoreVersionRoutes,
  adminStoreVersionRoutes,
} from './versions/version.routes';
import {
  publicStoreQuoteRoutes,
  adminStoreQuoteRoutes,
} from './quotes/quote.routes';

const publicStoreRouter = Router();
publicStoreRouter.use('/categories', publicStoreCategoryRoutes);
publicStoreRouter.use('/products', publicStoreProductRoutes);
publicStoreRouter.use('/orders', publicStoreOrderRoutes);
publicStoreRouter.use('/downloads', publicStoreDownloadRoutes);
publicStoreRouter.use('/settings', publicStoreSettingsRoutes);
publicStoreRouter.use('/analytics', publicStoreAnalyticsRoutes);
publicStoreRouter.use('/licenses', publicStoreLicenseRoutes);
publicStoreRouter.use('/versions', publicStoreVersionRoutes);
publicStoreRouter.use('/quotes', publicStoreQuoteRoutes);

const adminStoreRouter = Router();
adminStoreRouter.use('/categories', adminStoreCategoryRoutes);
adminStoreRouter.use('/products', adminStoreProductRoutes);
adminStoreRouter.use('/orders', adminStoreOrderRoutes);
adminStoreRouter.use('/payments', adminStorePaymentRoutes);
adminStoreRouter.use('/downloads', adminStoreDownloadRoutes);
adminStoreRouter.use('/settings', adminStoreSettingsRoutes);
adminStoreRouter.use('/analytics', adminStoreAnalyticsRoutes);
adminStoreRouter.use('/dashboard', adminStoreAnalyticsRoutes);
adminStoreRouter.use('/customers', adminStoreCustomerRoutes);
adminStoreRouter.use('/licenses', adminStoreLicenseRoutes);
adminStoreRouter.use('/versions', adminStoreVersionRoutes);
adminStoreRouter.use('/quotes', adminStoreQuoteRoutes);

export { publicStoreRouter, adminStoreRouter };
