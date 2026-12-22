import { v4 as generateUuid } from 'uuid';
import { BookRequest, CreateBookRequestInput } from '../../types/book-request';
import { BookRequestRepository } from '../interfaces/book-request-repository';

export class InMemoryBookRequestRepository implements BookRequestRepository {
  private bookRequests: BookRequest[];

  public constructor() {
    this.bookRequests = [];
  }

  public async findAllBookRequests(): Promise<BookRequest[]> {
    return this.bookRequests.map((bookRequest) => ({ ...bookRequest }));
  }

  public async createBookRequest(input: CreateBookRequestInput): Promise<BookRequest> {
    const newBookRequest: BookRequest = {
      id: generateUuid(),
      bookTitle: input.bookTitle,
      author: input.author,
      phoneNumber: input.phoneNumber,
      area: input.area,
      note: input.note,
      createdAt: new Date().toISOString()
    };

    this.bookRequests.unshift(newBookRequest);
    return { ...newBookRequest };
  }
}
