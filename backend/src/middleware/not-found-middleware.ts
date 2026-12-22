import { Request, Response } from 'express';
import { ApiErrorResponse } from '../types/api';

export function handleNotFoundRoute(request: Request, response: Response): void {
  const errorPayload: ApiErrorResponse = {
    isSuccess: false,
    message: `Route not found: ${request.method} ${request.originalUrl}`
  };
  response.status(404).json(errorPayload);
}
