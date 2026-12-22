import type { ApiRequestOptions } from '@types-app/api';
import type { Book, BookQueryFilter, CreateBookPayload, UpdateBookPayload } from '@types-app/book';
import { sendDeleteRequest, sendGetRequest, sendPostRequest, sendPutRequest } from './api-client';
import { API_ROUTES } from './api-routes';

export function getBooks(
  queryFilter?: BookQueryFilter,
  requestOptions?: ApiRequestOptions
): Promise<Book[]> {
  const mergedOptions: ApiRequestOptions = {
    shouldIncludeCredentials: false,
    ...requestOptions,
    queryParameters: {
      type: queryFilter?.type,
      search: queryFilter?.search,
      ...requestOptions?.queryParameters
    }
  };

  return sendGetRequest<Book[]>(API_ROUTES.books.list, mergedOptions);
}

export function getBookById(
  bookId: string,
  requestOptions?: ApiRequestOptions
): Promise<Book> {
  return sendGetRequest<Book>(API_ROUTES.books.byId(bookId), requestOptions);
}

export function createBook(
  payload: CreateBookPayload,
  requestOptions?: ApiRequestOptions
): Promise<Book> {
  return sendPostRequest<Book, CreateBookPayload>(
    API_ROUTES.books.create,
    payload,
    requestOptions
  );
}

export function updateBook(
  bookId: string,
  payload: UpdateBookPayload,
  requestOptions?: ApiRequestOptions
): Promise<Book> {
  return sendPutRequest<Book, UpdateBookPayload>(
    API_ROUTES.books.byId(bookId),
    payload,
    requestOptions
  );
}

export function deleteBook(
  bookId: string,
  requestOptions?: ApiRequestOptions
): Promise<null> {
  return sendDeleteRequest<null>(API_ROUTES.books.byId(bookId), requestOptions);
}
