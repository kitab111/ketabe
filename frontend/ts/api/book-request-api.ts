import type { ApiRequestOptions } from '@types-app/api';
import type { BookRequest, CreateBookRequestPayload } from '@types-app/book-request';
import { sendGetRequest, sendPostRequest } from './api-client';
import { API_ROUTES } from './api-routes';

export function getBookRequests(requestOptions?: ApiRequestOptions): Promise<BookRequest[]> {
  return sendGetRequest<BookRequest[]>(API_ROUTES.bookRequests.list, requestOptions);
}

export function createBookRequest(
  payload: CreateBookRequestPayload,
  requestOptions?: ApiRequestOptions
): Promise<BookRequest> {
  return sendPostRequest<BookRequest, CreateBookRequestPayload>(
    API_ROUTES.bookRequests.create,
    payload,
    {
      shouldIncludeCredentials: false,
      ...requestOptions
    }
  );
}
