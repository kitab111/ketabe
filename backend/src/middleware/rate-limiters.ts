import rateLimit, { RateLimitRequestHandler } from 'express-rate-limit';
import { environment } from '../config/environment';

function createRateLimiter(maxRequestsPerWindow: number, errorMessage: string): RateLimitRequestHandler {
  return rateLimit({
    windowMs: environment.rateLimitWindowMs,
    max: maxRequestsPerWindow,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      isSuccess: false,
      message: errorMessage
    }
  });
}

export const generalApiRateLimiter = createRateLimiter(
  environment.generalRateLimitMax,
  'Too many API requests. Please try again later.'
);

export const authRateLimiter = createRateLimiter(
  environment.authRateLimitMax,
  'Too many login attempts. Please wait before trying again.'
);

export const writeRateLimiter = createRateLimiter(
  environment.writeRateLimitMax,
  'Too many write operations. Please slow down and try again later.'
);

export const publicSubmissionRateLimiter = createRateLimiter(
  environment.publicSubmissionRateLimitMax,
  'Too many form submissions. Please try again later.'
);
