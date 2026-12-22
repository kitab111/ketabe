import { Request, Response } from 'express';
import { ApiResponse } from '../types/api';

interface HealthStatus {
  status: 'ok';
  timestamp: string;
}

export function getHealthStatus(_request: Request, response: Response): void {
  const payload: ApiResponse<HealthStatus> = {
    isSuccess: true,
    data: {
      status: 'ok',
      timestamp: new Date().toISOString()
    }
  };
  response.status(200).json(payload);
}
