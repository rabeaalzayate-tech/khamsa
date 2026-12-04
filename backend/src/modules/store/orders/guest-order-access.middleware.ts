import crypto from 'crypto';
import { CookieOptions, Request, Response, NextFunction } from 'express';
import { prisma } from '../../../config/prisma.config';
import { env, getAllowedOrigins } from '../../../config/env.config';
import { ApiError } from '../../../utils/api-error';

const TOKEN_FORMAT_REGEX = /^[A-Za-z0-9_-]{32,128}$/;
const ORDER_NUMBER_REGEX = /^[A-Za-z0-9_-]{3,40}$/;
const COOKIE_PREFIX = 'fc_guest_';
const HOST_COOKIE_PREFIX = '__Host-fc_guest_';
const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export const DEFAULT_GUEST_TOKEN_EXPIRY_DAYS = 90;

export function generateGuestOrderToken(): string {
  return crypto.randomBytes(32).toString('base64url');
}

export function hashGuestOrderToken(token: string): string {
  return crypto
    .createHmac('sha256', env.DOWNLOAD_TOKEN_SECRET)
    .update(token)
    .digest('hex');
}

export function verifyGuestOrderTokenHash(
  rawToken: string,
  expectedHash: string,
): boolean {
  const actual = Buffer.from(hashGuestOrderToken(rawToken), 'hex');
  const expected = Buffer.from(expectedHash, 'hex');
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

export function getGuestOrderCookieName(orderNumber: string): string {
  const safeOrderNumber = orderNumber.replace(/[^A-Za-z0-9_-]/g, '');
  if (!ORDER_NUMBER_REGEX.test(safeOrderNumber)) {
    throw ApiError.badRequest('Invalid order number format for cookie');
  }
  const isProduction = env.NODE_ENV === 'production';
  return `${isProduction ? HOST_COOKIE_PREFIX : COOKIE_PREFIX}${safeOrderNumber}`;
}

export function getGuestCookieOptions(expiresAt?: Date | null): CookieOptions {
  const isProduction = env.NODE_ENV === 'production';
  // __Host- cookies MUST have Secure=true, Path=/, and NO Domain attribute
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/',
    ...(expiresAt
      ? { expires: expiresAt }
      : { maxAge: DEFAULT_GUEST_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000 }),
  };
}

export function setGuestOrderCookie(
  res: Response,
  orderNumber: string,
  rawToken: string,
  expiresAt?: Date | null,
): void {
  const cookieName = getGuestOrderCookieName(orderNumber);
  res.cookie(cookieName, rawToken, getGuestCookieOptions(expiresAt));
}

export function clearGuestOrderCookie(res: Response, orderNumber: string): void {
  const isProduction = env.NODE_ENV === 'production';
  const safeOrderNumber = orderNumber.replace(/[^A-Za-z0-9_-]/g, '');
  const baseOpts: CookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/',
  };
  res.clearCookie(`${HOST_COOKIE_PREFIX}${safeOrderNumber}`, baseOpts);
  res.clearCookie(`${COOKIE_PREFIX}${safeOrderNumber}`, baseOpts);
}

function readGuestOrderCookie(req: Request, orderNumber: string): string | null {
  if (!req.cookies || typeof req.cookies !== 'object') return null;
  const safeOrderNumber = orderNumber.replace(/[^A-Za-z0-9_-]/g, '');
  const hostVal = req.cookies[`${HOST_COOKIE_PREFIX}${safeOrderNumber}`];
  const stdVal = req.cookies[`${COOKIE_PREFIX}${safeOrderNumber}`];
  const raw = typeof hostVal === 'string' ? hostVal : typeof stdVal === 'string' ? stdVal : null;
  return raw && raw.trim() ? raw.trim() : null;
}

export function extractAllGuestCookieEntries(
  req: Request,
): Array<{ orderNumber: string; rawToken: string }> {
  if (!req.cookies || typeof req.cookies !== 'object') return [];
  const entries: Array<{ orderNumber: string; rawToken: string }> = [];
  for (const [name, value] of Object.entries(req.cookies)) {
    if (typeof value !== 'string' || !TOKEN_FORMAT_REGEX.test(value.trim())) {
      continue;
    }
    if (name.startsWith(HOST_COOKIE_PREFIX)) {
      const orderNumber = name.slice(HOST_COOKIE_PREFIX.length);
      if (ORDER_NUMBER_REGEX.test(orderNumber)) {
        entries.push({ orderNumber, rawToken: value.trim() });
      }
    } else if (name.startsWith(COOKIE_PREFIX)) {
      const orderNumber = name.slice(COOKIE_PREFIX.length);
      if (ORDER_NUMBER_REGEX.test(orderNumber)) {
        entries.push({ orderNumber, rawToken: value.trim() });
      }
    }
  }
  return entries;
}

/**
 * CSRF protection for cookie-authenticated store endpoints:
 * Verifies Origin/Referer against allowed origins when present,
 * and blocks cross-site browser requests from untrusted origins.
 */
export const verifyStoreCsrfOrigin = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const originHeader = req.headers.origin;
  const refererHeader = req.headers.referer;
  const secFetchSite = req.headers['sec-fetch-site'];

  const allowed = getAllowedOrigins().filter(o => o !== '*');

  if (originHeader) {
    const isAllowed =
      allowed.includes(originHeader) ||
      (env.NODE_ENV !== 'production' && originHeader.endsWith('.vercel.app'));
    if (!isAllowed) {
      return next(ApiError.forbidden('Cross-site request origin rejected'));
    }
    return next();
  }

  if (refererHeader) {
    try {
      const refOrigin = new URL(refererHeader).origin;
      const isAllowed =
        allowed.includes(refOrigin) ||
        (env.NODE_ENV !== 'production' && refOrigin.endsWith('.vercel.app'));
      if (!isAllowed) {
        return next(ApiError.forbidden('Cross-site referer rejected'));
      }
      return next();
    } catch {
      return next(ApiError.forbidden('Invalid referer header'));
    }
  }

  if (secFetchSite === 'cross-site') {
    return next(ApiError.forbidden('Cross-site request rejected'));
  }

  // State-changing requests without Origin or Referer are rejected to prevent
  // CSRF from stripped-referrer or forged non-origin requests.
  if (STATE_CHANGING_METHODS.has(req.method.toUpperCase())) {
    return next(
      ApiError.forbidden('Origin or Referer header required for state-changing request'),
    );
  }

  next();
};

export const authenticateGuestOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const orderNumberRaw = req.params.orderNumber ?? req.body?.orderNumber;
    const orderNumber =
      typeof orderNumberRaw === 'string' ? orderNumberRaw.trim() : '';

    if (!orderNumber) {
      return next(ApiError.forbidden('Order access denied or invalid cookie'));
    }

    const order = await prisma.storeOrder.findUnique({
      where: { orderNumber },
      select: {
        id: true,
        orderNumber: true,
        userId: true,
        accessTokenHash: true,
        tokenExpiresAt: true,
        tokenRevokedAt: true,
      },
    });

    if (!order) {
      return next(ApiError.forbidden('Order access denied or invalid cookie'));
    }

    // 1. Authenticated Customer Ownership check (cross-device access for logged-in owner)
    if (req.user?.userId && order.userId && order.userId === req.user.userId) {
      (req as Request & { guestOrderId?: string; guestOrderNumber?: string }).guestOrderId =
        order.id;
      (req as Request & { guestOrderId?: string; guestOrderNumber?: string }).guestOrderNumber =
        order.orderNumber;
      return next();
    }

    // 2. Fallback to strict HttpOnly Guest Order Cookie verification
    const rawToken = readGuestOrderCookie(req, orderNumber);
    if (!rawToken || !TOKEN_FORMAT_REGEX.test(rawToken) || !order.accessTokenHash) {
      return next(ApiError.forbidden('Order access denied or invalid cookie'));
    }

    if (order.tokenRevokedAt !== null && order.tokenRevokedAt !== undefined) {
      clearGuestOrderCookie(res, orderNumber);
      return next(ApiError.forbidden('Order access denied or invalid cookie'));
    }

    if (order.tokenExpiresAt && order.tokenExpiresAt <= new Date()) {
      clearGuestOrderCookie(res, orderNumber);
      return next(ApiError.forbidden('Order access denied or invalid cookie'));
    }

    if (!verifyGuestOrderTokenHash(rawToken, order.accessTokenHash)) {
      return next(ApiError.forbidden('Order access denied or invalid cookie'));
    }

    prisma.storeOrder
      .update({
        where: { id: order.id },
        data: { tokenLastUsedAt: new Date() },
      })
      .catch(() => {});

    (req as Request & { guestOrderId?: string; guestOrderNumber?: string }).guestOrderId =
      order.id;
    (req as Request & { guestOrderId?: string; guestOrderNumber?: string }).guestOrderNumber =
      order.orderNumber;

    next();
  } catch (error) {
    next(error);
  }
};
