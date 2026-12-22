import { BookRepository } from '../repositories/interfaces/book-repository';
import { ApplicationError } from '../types/api';
import { Book, BookFilterQuery, CreateBookInput, UpdateBookInput } from '../types/book';
import { assertValidUuid } from '../validators/uuid-validator';

export class BookService {
  private readonly bookRepository: BookRepository;

  public constructor(bookRepository: BookRepository) {
    this.bookRepository = bookRepository;
  }

  public async getBooks(filterQuery: BookFilterQuery): Promise<Book[]> {
    return this.bookRepository.findAllBooks(filterQuery);
  }

  public async getBookById(bookId: string): Promise<Book> {
    assertValidUuid(bookId, 'book');

    const book = await this.bookRepository.findBookById(bookId);
    if (!book) {
      throw new ApplicationError('Book not found.', 404);
    }

    return book;
  }

  public async createBook(input: CreateBookInput): Promise<Book> {
    return this.bookRepository.createBook(input);
  }

  public async updateBook(bookId: string, input: UpdateBookInput): Promise<Book> {
    assertValidUuid(bookId, 'book');

    const updatedBook = await this.bookRepository.updateBook(bookId, input);
    if (!updatedBook) {
      throw new ApplicationError('Book not found.', 404);
    }

    return updatedBook;
  }

  public async deleteBook(bookId: string): Promise<void> {
    assertValidUuid(bookId, 'book');

    const wasDeleted = await this.bookRepository.deleteBook(bookId);
    if (!wasDeleted) {
      throw new ApplicationError('Book not found.', 404);
    }
  }
}
