import { Book, BookFilterQuery, CreateBookInput, UpdateBookInput } from '../../types/book';

export interface BookRepository {
  findAllBooks(filterQuery: BookFilterQuery): Promise<Book[]>;
  findBookById(bookId: string): Promise<Book | null>;
  createBook(input: CreateBookInput): Promise<Book>;
  updateBook(bookId: string, input: UpdateBookInput): Promise<Book | null>;
  deleteBook(bookId: string): Promise<boolean>;
}
