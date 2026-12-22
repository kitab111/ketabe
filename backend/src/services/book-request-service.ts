import { BookRequestRepository } from '../repositories/interfaces/book-request-repository';
import { BookRequest, CreateBookRequestInput } from '../types/book-request';

export class BookRequestService {
  private readonly bookRequestRepository: BookRequestRepository;

  public constructor(bookRequestRepository: BookRequestRepository) {
    this.bookRequestRepository = bookRequestRepository;
  }

  public async getBookRequests(): Promise<BookRequest[]> {
    return this.bookRequestRepository.findAllBookRequests();
  }

  public async createBookRequest(input: CreateBookRequestInput): Promise<BookRequest> {
    return this.bookRequestRepository.createBookRequest(input);
  }
}
