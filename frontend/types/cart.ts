import type { BookConditionType } from './book';

export interface CartItem {
  bookId: string;
  title: string;
  type: BookConditionType;
  priceUsd: number;
}
