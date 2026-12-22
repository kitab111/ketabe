import type { BookConditionType } from './book';

export interface OrderItem {
  id: string;
  bookId: string;
  title: string;
  type: BookConditionType;
  priceUsd: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  totalUsd: number;
  createdAt: string;
}

export interface CreateOrderItemPayload {
  bookId: string;
  title: string;
  type: BookConditionType;
  priceUsd: number;
}

export interface CreateOrderPayload {
  items: CreateOrderItemPayload[];
}
