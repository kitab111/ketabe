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

export type ApiQueryValue = string | number | boolean | undefined;

export interface ApiRequestOptions {
  shouldIncludeCredentials?: boolean;
  shouldIncludeDefaultHeaders?: boolean;
  shouldIncludeAuthHeader?: boolean;
  customHeaders?: Record<string, string>;
  queryParameters?: Record<string, ApiQueryValue>;
  timeoutMs?: number;
}

export interface ApiClientConfig {
  baseUrl: string;
  clientName: string;
  defaultTimeoutMs: number;
  defaultAuthToken: string | null;
}

export interface InternalRequestFlags {
  shouldIncludeDefaultHeaders: boolean;
  shouldIncludeAuthHeader: boolean;
  customHeaders?: Record<string, string>;
}
