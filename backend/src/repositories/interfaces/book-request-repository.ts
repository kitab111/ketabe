import { BookRequest, CreateBookRequestInput } from '../../types/book-request';

export interface BookRequestRepository {
  findAllBookRequests(): Promise<BookRequest[]>;
  createBookRequest(input: CreateBookRequestInput): Promise<BookRequest>;
}
