import { Router } from 'express';
import { authRoutes } from '../modules/auth/auth.routes';
import { userRoutes } from '../modules/users/user.routes';
import {
  publicArticleRoutes,
  adminArticleRoutes,
} from '../modules/articles/article.routes';
import {
  publicVideoRoutes,
  adminVideoRoutes,
} from '../modules/videos/video.routes';
import { mediaRoutes } from '../modules/media/media.routes';
import {
  publicSettingsRoutes,
  adminSettingsRoutes,
} from '../modules/settings/settings.routes';
import {
  publicFeaturedLinkRoutes,
  adminFeaturedLinkRoutes,
} from '../modules/featured-links/featured-link.routes';
import { backupRoutes } from '../modules/backup/backup.routes';
import contactRoutes from '../modules/contact/contact.routes';
import {
  publicStoreRouter,
  adminStoreRouter,
} from '../modules/store/store.routes';
import { prisma } from '../config/prisma.config';
import { ApiResponse } from '../utils/api-response';

const router = Router();

// Health Check: /api/v1/health
router.get('/health', async (_req, res) => {
  let dbStatus = 'disconnected';
  try {
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = 'connected';
  } catch {
    dbStatus = 'disconnected';
  }

  return ApiResponse.success(
    res,
    {
      status: 'online',
      database: dbStatus,
      databaseEngine: 'MySQL',
      timestamp: new Date().toISOString(),
    },
    'API v1 is healthy',
  );
});

// ============================================
// Auth Routes: /api/v1/auth
// ============================================
router.use('/auth', authRoutes);

// ============================================
// Public Routes: /api/v1/public
// ============================================
const publicRouter = Router();
publicRouter.use('/articles', publicArticleRoutes);
publicRouter.use('/videos', publicVideoRoutes);
publicRouter.use('/settings', publicSettingsRoutes);
publicRouter.use('/featured-links', publicFeaturedLinkRoutes);
publicRouter.use('/contact', contactRoutes);
publicRouter.use('/store', publicStoreRouter);
router.use('/public', publicRouter);

// ============================================
// Admin Routes: /api/v1/admin
// ============================================
const adminRouter = Router();
adminRouter.use('/users', userRoutes);
adminRouter.use('/articles', adminArticleRoutes);
adminRouter.use('/videos', adminVideoRoutes);
adminRouter.use('/featured-links', adminFeaturedLinkRoutes);
adminRouter.use('/media', mediaRoutes);
adminRouter.use('/settings', adminSettingsRoutes);
adminRouter.use('/backups', backupRoutes);
adminRouter.use('/store', adminStoreRouter);
router.use('/admin', adminRouter);

export const apiRoutes = router;

