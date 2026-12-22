import { NextFunction, Request, Response } from 'express';
import { BookService } from '../services/book-service';
import { ApiResponse } from '../types/api';
import { Book, BookConditionType, BookFilterQuery } from '../types/book';
import { parseCreateBookInput, parseUpdateBookInput } from '../validators/book-validator';

function extractBookFilterQuery(request: Request): BookFilterQuery {
  const rawType = typeof request.query.type === 'string' ? request.query.type.trim() : undefined;
  const rawSearchQuery = typeof request.query.search === 'string' ? request.query.search.trim() : undefined;

  let bookType: BookConditionType | 'all' | undefined;
  if (rawType === 'new' || rawType === 'used' || rawType === 'all') {
    bookType = rawType;
  }

  return {
    type: bookType,
    searchQuery: rawSearchQuery
  };
}

export class BookController {
  private readonly bookService: BookService;

  public constructor(bookService: BookService) {
    this.bookService = bookService;
  }

  public getBooks = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const filterQuery = extractBookFilterQuery(request);
      const books = await this.bookService.getBooks(filterQuery);
      const payload: ApiResponse<Book[]> = {
        isSuccess: true,
        data: books
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public getBookById = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const book = await this.bookService.getBookById(request.params.bookId);
      const payload: ApiResponse<Book> = {
        isSuccess: true,
        data: book
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public createBook = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const bookInput = parseCreateBookInput(request.body);
      const createdBook = await this.bookService.createBook(bookInput);
      const payload: ApiResponse<Book> = {
        isSuccess: true,
        data: createdBook,
        message: 'Book created successfully.'
      };
      response.status(201).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public updateBook = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const updateInput = parseUpdateBookInput(request.body);
      const updatedBook = await this.bookService.updateBook(request.params.bookId, updateInput);
      const payload: ApiResponse<Book> = {
        isSuccess: true,
        data: updatedBook,
        message: 'Book updated successfully.'
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public deleteBook = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      await this.bookService.deleteBook(request.params.bookId);
      const payload: ApiResponse<null> = {
        isSuccess: true,
        data: null,
        message: 'Book deleted successfully.'
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };
}
