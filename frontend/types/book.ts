export type BookConditionType = 'new' | 'used';
export type BookFilterValue = 'all' | BookConditionType;

export interface Book {
  id: string;
  title: string;
  author: string;
  priceUsd: number | null;
  type: BookConditionType;
  condition: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookPayload {
  title: string;
  author: string;
  priceUsd: number | null;
  type: BookConditionType;
  condition: string;
  imageUrl: string;
}

export interface UpdateBookPayload {
  title?: string;
  author?: string;
  priceUsd?: number | null;
  type?: BookConditionType;
  condition?: string;
  imageUrl?: string;
}

export interface BookQueryFilter {
  type?: BookFilterValue;
  search?: string;
}
