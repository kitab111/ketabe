export interface ApiResponse<TData> {
  isSuccess: boolean;
  data: TData;
  message?: string;
}

export interface ApiErrorResponse {
  isSuccess: false;
  message: string;
  details?: string[];
}

export class ApplicationError extends Error {
  public readonly statusCode: number;
  public readonly details?: string[];

  public constructor(message: string, statusCode: number, details?: string[]) {
    super(message);
    this.name = 'ApplicationError';
    this.statusCode = statusCode;
    this.details = details;
  }
}
