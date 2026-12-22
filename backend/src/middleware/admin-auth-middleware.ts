import { NextFunction, Request, Response } from 'express';
import { environment } from '../config/environment';
import { AuthService } from '../services/auth-service';
import { ApplicationError } from '../types/api';

export function extractSessionToken(request: Request): string | null {
  const cookieToken = request.cookies?.[environment.sessionCookieName];
  if (typeof cookieToken === 'string' && cookieToken.trim() !== '') {
    return cookieToken.trim();
  }

  const authorizationHeader = request.headers.authorization;
  if (typeof authorizationHeader === 'string' && authorizationHeader.startsWith('Bearer ')) {
    const bearerToken = authorizationHeader.slice('Bearer '.length).trim();
    return bearerToken !== '' ? bearerToken : null;
  }

  return null;
}

export function createAdminAuthMiddleware(authService: AuthService) {
  return function requireAdminSession(request: Request, _response: Response, next: NextFunction): void {
    const sessionToken = extractSessionToken(request);
    if (!sessionToken || !authService.isSessionValid(sessionToken)) {
      next(new ApplicationError('Admin authentication is required.', 401));
      return;
    }

    next();
  };
}
