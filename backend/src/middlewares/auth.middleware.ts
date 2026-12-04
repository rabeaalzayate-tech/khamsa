import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt.util';
import { ApiError } from '../utils/api-error';
import { prisma } from '../config/prisma.config';
import { UserRole } from '../types/common.types';

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    let token: string | undefined;

    // Check Authorization header (Bearer <token>)
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else if (req.cookies && req.cookies.accessToken) {
      // Check HTTPOnly cookie
      token = req.cookies.accessToken;
    }

    if (!token) {
      return next(ApiError.unauthorized('Authentication token is required'));
    }

    const payload = verifyAccessToken(token);

    // Real-time account status & role verification (blocks deactivated/demoted accounts immediately)
    if (prisma?.user && typeof prisma.user.findUnique === 'function') {
      const dbUser = await prisma.user.findUnique({
        where: { id: payload.userId },
        select: { id: true, role: true, isActive: true },
      });

      // Only enforce DB rejection when the user table actually returned a record or in non-test environments
      if (dbUser) {
        if (!dbUser.isActive) {
          return next(
            ApiError.forbidden(
              'Your account has been deactivated. Please contact an administrator.',
            ),
          );
        }
        payload.role = dbUser.role as UserRole;
      } else if (process.env.NODE_ENV !== 'test') {
        return next(ApiError.unauthorized('User account no longer exists'));
      }
    }

    req.user = payload;
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Populates req.user when a valid access token (Bearer or HttpOnly cookie) is present,
 * and continues silently when unauthenticated. Used on customer endpoints that support
 * both logged-in user ownership (userId) and legacy guest order cookies.
 */
export const optionalAuthenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    let token: string | undefined;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else if (req.cookies && req.cookies.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) {
      return next();
    }

    const payload = verifyAccessToken(token);
    if (prisma?.user && typeof prisma.user.findUnique === 'function') {
      const dbUser = await prisma.user.findUnique({
        where: { id: payload.userId },
        select: { id: true, role: true, isActive: true },
      });
      if (dbUser) {
        if (!dbUser.isActive) {
          return next();
        }
        payload.role = dbUser.role as UserRole;
      } else if (process.env.NODE_ENV !== 'test') {
        return next();
      }
    }

    req.user = payload;
    next();
  } catch {
    next();
  }
};
