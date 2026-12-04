import express, { Application, NextFunction, Request, Response } from 'express';
import crypto from 'crypto';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { env, getAllowedOrigins } from './config/env.config';
import { connectDatabase } from './config/database.config';
import { prisma } from './config/prisma.config';
import { apiRoutes } from './routes';
import { apiLimiter } from './middlewares/rate-limiter.middleware';
import { notFoundHandler } from './middlewares/not-found.middleware';
import { errorHandler } from './middlewares/error.middleware';
import { ApiError } from './utils/api-error';
import { ApiResponse } from './utils/api-response';

export const createApp = (): Application => {
  const app: Application = express();

  // Trust reverse proxy (Cloudflare, Nginx, etc.)
  app.set('trust proxy', 1);

  // Request ID tracing (never logs secrets or tokens)
  app.use((req: Request, res: Response, next: NextFunction) => {
    const incomingId = req.headers['x-request-id'];
    const requestId =
      typeof incomingId === 'string' && /^[A-Za-z0-9_-]{8,64}$/.test(incomingId)
        ? incomingId
        : crypto.randomUUID();
    (req as Request & { requestId?: string }).requestId = requestId;
    res.setHeader('X-Request-Id', requestId);
    next();
  });

  // Security headers
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      crossOriginEmbedderPolicy: false,
    }),
  );

  // CORS configuration (never allow wildcard '*' when credentials: true)
  const allowedOrigins = getAllowedOrigins().filter(o => o !== '*');
  app.use(
    cors({
      origin: (origin, callback) => {
        if (
          !origin ||
          allowedOrigins.includes(origin) ||
          (env.NODE_ENV !== 'production' && origin.endsWith('.vercel.app'))
        ) {
          callback(null, true);
        } else {
          callback(ApiError.forbidden(`CORS origin '${origin}' not allowed`));
        }
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    }),
  );

  // Rate Limiting
  app.use('/api', apiLimiter);

  // Body parsers
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(cookieParser());

  // Response compression
  app.use(compression());

  // Request Logging (exclude logging in test mode)
  if (env.NODE_ENV !== 'test') {
    app.use(
      morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev', {
        skip: (req: Request) => req.url === '/health',
      }),
    );
  }

  // DB Connection Middleware for Serverless / Cloud
  app.use(async (_req: Request, _res: Response, next) => {
    try {
      await connectDatabase();
      next();
    } catch (err) {
      console.error('Database connection middleware error:', err);
      next(err);
    }
  });

  // Root endpoint
  app.get('/', (_req: Request, res: Response) => {
    return ApiResponse.success(
      res,
      {
        name: 'Khamsa CMS API',
        brand: 'خمسة برمجة بالبلدي',
        version: '1.0.0',
        databaseEngine: 'MySQL',
        status: 'online',
        endpoints: {
          health: '/health',
          apiHealth: '/api/v1/health',
          articles: '/api/v1/public/articles',
          videos: '/api/v1/public/videos',
          settings: '/api/v1/public/settings',
        },
      },
      'Welcome to Khamsa CMS API',
    );
  });

  // Health Check Endpoint
  app.get('/health', async (_req: Request, res: Response) => {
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
        environment: env.NODE_ENV,
        database: dbStatus,
        databaseEngine: 'MySQL',
        timestamp: new Date().toISOString(),
      },
      'API is healthy',
    );
  });

  // Central API routes
  app.use('/api/v1', apiRoutes);

  // 404 Handler
  app.use(notFoundHandler);

  // Centralized Error Handler
  app.use(errorHandler);

  return app;
};
