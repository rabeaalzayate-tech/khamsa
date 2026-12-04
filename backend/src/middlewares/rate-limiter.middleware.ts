import rateLimit from 'express-rate-limit';
import { env } from '../config/env.config';

// General API rate limiter (100 requests per 15 minutes in production)
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === 'test' ? 10000 : 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later.',
    errors: [],
  },
});

// Stricter rate limiter for authentication routes (login / refresh)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === 'test' ? 10000 : 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again in 15 minutes.',
    errors: [],
  },
});

// Rate limiter for store checkout submissions
export const storeCheckoutLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === 'test' ? 10000 : 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many checkout attempts, please wait a few minutes and try again.',
    errors: [],
  },
});

// Rate limiter for store guest order access & tracking
export const storeTrackingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === 'test' ? 10000 : 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many order verification attempts, please try again later.',
    errors: [],
  },
});

// Strict rate limiter for one-time guest access claim submissions
export const storeClaimLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === 'test' ? 10000 : 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many access recovery attempts, please try again in 15 minutes.',
    errors: [],
  },
});

// Rate limiter for digital download authorization requests
export const storeDownloadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === 'test' ? 10000 : 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many download requests, please try again later.',
    errors: [],
  },
});

// Strict rate limiter for public license activation & validation
export const storeLicenseLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === 'test' ? 10000 : 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many license requests, please try again later.',
    errors: [],
  },
});

// Rate limiter for public funnel analytics events
export const storeAnalyticsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === 'test' ? 10000 : 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many analytics events, please slow down.',
    errors: [],
  },
});
