export interface BookRequest {
  id: string;
  bookTitle: string;
  author: string;
  phoneNumber: string;
  area: string;
  note: string;
  createdAt: string;
}

export interface CreateBookRequestPayload {
  bookTitle: string;
  author: string;
  phoneNumber: string;
  area: string;
  note: string;
}
