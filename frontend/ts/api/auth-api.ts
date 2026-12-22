import type { ApiRequestOptions } from '@types-app/api';
import type { AdminLoginPayload, AuthStatus } from '@types-app/auth';
import { sendGetRequest, sendPostRequest } from './api-client';
import { API_ROUTES } from './api-routes';

export function loginAdmin(
  payload: AdminLoginPayload,
  requestOptions?: ApiRequestOptions
): Promise<AuthStatus> {
  return sendPostRequest<AuthStatus, AdminLoginPayload>(
    API_ROUTES.auth.login,
    payload,
    requestOptions
  );
}

export function logoutAdmin(requestOptions?: ApiRequestOptions): Promise<AuthStatus> {
  return sendPostRequest<AuthStatus, Record<string, never>>(
    API_ROUTES.auth.logout,
    {},
    requestOptions
  );
}

export function getAdminAuthStatus(requestOptions?: ApiRequestOptions): Promise<AuthStatus> {
  return sendGetRequest<AuthStatus>(API_ROUTES.auth.status, requestOptions);
}
