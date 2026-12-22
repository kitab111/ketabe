import { NextFunction, Request, Response } from 'express';
import { environment } from '../config/environment';
import { extractSessionToken } from '../middleware/admin-auth-middleware';
import { AuthService } from '../services/auth-service';
import { ApiResponse, ApplicationError } from '../types/api';
import { AuthStatusResponse } from '../types/auth';

export class AuthController {
  private readonly authService: AuthService;

  public constructor(authService: AuthService) {
    this.authService = authService;
  }

  public loginAdmin = (request: Request, response: Response, next: NextFunction): void => {
    try {
      const password = typeof request.body?.password === 'string' ? request.body.password : '';
      if (password === '') {
        throw new ApplicationError('Admin password is required.', 400);
      }

      const session = this.authService.createAdminSession(password);

      response.cookie(environment.sessionCookieName, session.id, {
        httpOnly: true,
        sameSite: 'lax',
        secure: environment.isProduction,
        maxAge: environment.sessionTtlMs
      });

      const payload: ApiResponse<AuthStatusResponse> = {
        isSuccess: true,
        data: {
          isAuthenticated: true,
          expiresAt: session.expiresAt
        },
        message: 'Admin login successful.'
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public logoutAdmin = (request: Request, response: Response): void => {
    const sessionToken = extractSessionToken(request);
    this.authService.revokeSession(sessionToken);

    response.clearCookie(environment.sessionCookieName, {
      httpOnly: true,
      sameSite: 'lax',
      secure: environment.isProduction
    });

    const payload: ApiResponse<AuthStatusResponse> = {
      isSuccess: true,
      data: {
        isAuthenticated: false,
        expiresAt: null
      },
      message: 'Admin logout successful.'
    };
    response.status(200).json(payload);
  };

  public getAuthStatus = (request: Request, response: Response): void => {
    const sessionToken = extractSessionToken(request);
    const activeSession = this.authService.findValidSession(sessionToken);

    const payload: ApiResponse<AuthStatusResponse> = {
      isSuccess: true,
      data: {
        isAuthenticated: activeSession !== null,
        expiresAt: activeSession?.expiresAt ?? null
      }
    };
    response.status(200).json(payload);
  };
}
