import { v4 as generateUuid } from 'uuid';
import { Book, BookFilterQuery, CreateBookInput, UpdateBookInput } from '../../types/book';
import { BookRepository } from '../interfaces/book-repository';

function matchesBookTypeFilter(book: Book, filterQuery: BookFilterQuery): boolean {
  if (!filterQuery.type || filterQuery.type === 'all') {
    return true;
  }

  return book.type === filterQuery.type;
}

function matchesSearchQuery(book: Book, filterQuery: BookFilterQuery): boolean {
  const normalizedQuery = (filterQuery.searchQuery ?? '').trim().toLowerCase();
  if (normalizedQuery === '') {
    return true;
  }

  const searchableText = `${book.title} ${book.author}`.toLowerCase();
  return searchableText.includes(normalizedQuery);
}

export class InMemoryBookRepository implements BookRepository {
  private books: Book[];

  public constructor(initialBooks: Book[]) {
    this.books = initialBooks.map((book) => ({ ...book }));
  }

  public async findAllBooks(filterQuery: BookFilterQuery): Promise<Book[]> {
    return this.books
      .filter((book) => matchesBookTypeFilter(book, filterQuery))
      .filter((book) => matchesSearchQuery(book, filterQuery))
      .map((book) => ({ ...book }));
  }

  public async findBookById(bookId: string): Promise<Book | null> {
    const matchedBook = this.books.find((book) => book.id === bookId);
    return matchedBook ? { ...matchedBook } : null;
  }

  public async createBook(input: CreateBookInput): Promise<Book> {
    const timestamp = new Date().toISOString();
    const newBook: Book = {
      id: generateUuid(),
      title: input.title,
      author: input.author,
      priceUsd: input.priceUsd,
      type: input.type,
      condition: input.condition,
      imageUrl: input.imageUrl,
      createdAt: timestamp,
      updatedAt: timestamp
    };

    this.books.unshift(newBook);
    return { ...newBook };
  }

  public async updateBook(bookId: string, input: UpdateBookInput): Promise<Book | null> {
    const bookIndex = this.books.findIndex((book) => book.id === bookId);
    if (bookIndex === -1) {
      return null;
    }

    const existingBook = this.books[bookIndex];
    const updatedBook: Book = {
      ...existingBook,
      title: input.title ?? existingBook.title,
      author: input.author ?? existingBook.author,
      priceUsd: input.priceUsd !== undefined ? input.priceUsd : existingBook.priceUsd,
      type: input.type ?? existingBook.type,
      condition: input.condition ?? existingBook.condition,
      imageUrl: input.imageUrl ?? existingBook.imageUrl,
      updatedAt: new Date().toISOString()
    };

    this.books[bookIndex] = updatedBook;
    return { ...updatedBook };
  }

  public async deleteBook(bookId: string): Promise<boolean> {
    const initialLength = this.books.length;
    this.books = this.books.filter((book) => book.id !== bookId);
    return this.books.length < initialLength;
  }
}
