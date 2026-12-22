import type { ApiRequestOptions } from '@types-app/api';
import type { CreateOrderPayload, Order } from '@types-app/order';
import { sendGetRequest, sendPostRequest } from './api-client';
import { API_ROUTES } from './api-routes';

export function getOrders(requestOptions?: ApiRequestOptions): Promise<Order[]> {
  return sendGetRequest<Order[]>(API_ROUTES.orders.list, requestOptions);
}

export function createOrder(
  payload: CreateOrderPayload,
  requestOptions?: ApiRequestOptions
): Promise<Order> {
  return sendPostRequest<Order, CreateOrderPayload>(API_ROUTES.orders.create, payload, {
    shouldIncludeCredentials: false,
    ...requestOptions
  });
}
