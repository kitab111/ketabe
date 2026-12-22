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

export type BookConditionType = 'new' | 'used';

export interface CreateBookInput {
  title: string;
  author: string;
  priceUsd: number | null;
  type: BookConditionType;
  condition: string;
  imageUrl: string;
}

export interface UpdateBookInput {
  title?: string;
  author?: string;
  priceUsd?: number | null;
  type?: BookConditionType;
  condition?: string;
  imageUrl?: string;
}

export interface BookFilterQuery {
  type?: BookConditionType | 'all';
  searchQuery?: string;
}
