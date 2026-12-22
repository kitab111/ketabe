import { NextFunction, Request, Response } from 'express';
import { environment } from '../config/environment';
import { ApiErrorResponse, ApplicationError } from '../types/api';

export function handleApplicationError(
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction
): void {
  if (error instanceof ApplicationError) {
    const errorPayload: ApiErrorResponse = {
      isSuccess: false,
      message: error.message,
      details: error.details
    };
    response.status(error.statusCode).json(errorPayload);
    return;
  }

  if (!environment.isProduction) {
    console.error('Unhandled backend error:', error);
  }

  const fallbackPayload: ApiErrorResponse = {
    isSuccess: false,
    message: 'An unexpected server error occurred.'
  };
  response.status(500).json(fallbackPayload);
}
