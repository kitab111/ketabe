import axios, { AxiosError, AxiosHeaders, AxiosInstance, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';
import type { ApiClientConfig, ApiErrorResponse, ApiRequestOptions, ApiResponse, InternalRequestFlags } from '@types-app/api';
import { siteConfig } from '@app/config/site-config';

interface FlaggedAxiosRequestConfig extends InternalAxiosRequestConfig {
  requestFlags?: InternalRequestFlags;
}

const apiClientConfig: ApiClientConfig = {
  baseUrl: siteConfig.apiBaseUrl,
  clientName: siteConfig.clientName,
  defaultTimeoutMs: siteConfig.apiTimeoutMs,
  defaultAuthToken: null
};

function buildDefaultHeaders(): Record<string, string> {
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-Client-Name': apiClientConfig.clientName
  };
}

function applyCentralHeadersAndAuth(config: FlaggedAxiosRequestConfig): FlaggedAxiosRequestConfig {
  const requestFlags: InternalRequestFlags = config.requestFlags ?? {
    shouldIncludeDefaultHeaders: true,
    shouldIncludeAuthHeader: true
  };

  const headers = new AxiosHeaders();

  if (requestFlags.shouldIncludeDefaultHeaders) {
    const defaultHeaders = buildDefaultHeaders();
    Object.entries(defaultHeaders).forEach(([headerName, headerValue]) => {
      headers.set(headerName, headerValue);
    });
  }

  if (requestFlags.shouldIncludeAuthHeader && apiClientConfig.defaultAuthToken) {
    headers.set('Authorization', `Bearer ${apiClientConfig.defaultAuthToken}`);
  }

  if (requestFlags.customHeaders) {
    Object.entries(requestFlags.customHeaders).forEach(([headerName, headerValue]) => {
      headers.set(headerName, headerValue);
    });
  }

  config.headers = headers;
  return config;
}

export const apiClient: AxiosInstance = axios.create({
  baseURL: apiClientConfig.baseUrl,
  timeout: apiClientConfig.defaultTimeoutMs,
  withCredentials: true
});

apiClient.interceptors.request.use((config) =>
  applyCentralHeadersAndAuth(config as FlaggedAxiosRequestConfig)
);

export function setApiAuthToken(authToken: string | null): void {
  apiClientConfig.defaultAuthToken = authToken;
}

function buildAxiosRequestConfig(options?: ApiRequestOptions): AxiosRequestConfig & { requestFlags: InternalRequestFlags } {
  return {
    withCredentials: options?.shouldIncludeCredentials ?? true,
    params: options?.queryParameters,
    timeout: options?.timeoutMs ?? apiClientConfig.defaultTimeoutMs,
    requestFlags: {
      shouldIncludeDefaultHeaders: options?.shouldIncludeDefaultHeaders ?? true,
      shouldIncludeAuthHeader: options?.shouldIncludeAuthHeader ?? true,
      customHeaders: options?.customHeaders
    }
  };
}

export function extractApiErrorMessage(error: unknown, fallbackMessage: string): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    const serverMessage = axiosError.response?.data?.message;
    if (typeof serverMessage === 'string' && serverMessage.trim() !== '') {
      return serverMessage;
    }
  }

  if (error instanceof Error && error.message.trim() !== '') {
    return error.message;
  }

  return fallbackMessage;
}

export async function sendGetRequest<TData>(
  route: string,
  options?: ApiRequestOptions
): Promise<TData> {
  const response = await apiClient.get<ApiResponse<TData>>(route, buildAxiosRequestConfig(options));
  return response.data.data;
}

export async function sendPostRequest<TData, TPayload>(
  route: string,
  payload: TPayload,
  options?: ApiRequestOptions
): Promise<TData> {
  const response = await apiClient.post<ApiResponse<TData>>(route, payload, buildAxiosRequestConfig(options));
  return response.data.data;
}

export async function sendPutRequest<TData, TPayload>(
  route: string,
  payload: TPayload,
  options?: ApiRequestOptions
): Promise<TData> {
  const response = await apiClient.put<ApiResponse<TData>>(route, payload, buildAxiosRequestConfig(options));
  return response.data.data;
}

export async function sendPatchRequest<TData, TPayload>(
  route: string,
  payload: TPayload,
  options?: ApiRequestOptions
): Promise<TData> {
  const response = await apiClient.patch<ApiResponse<TData>>(route, payload, buildAxiosRequestConfig(options));
  return response.data.data;
}

export async function sendDeleteRequest<TData>(
  route: string,
  options?: ApiRequestOptions
): Promise<TData> {
  const response = await apiClient.delete<ApiResponse<TData>>(route, buildAxiosRequestConfig(options));
  return response.data.data;
}
