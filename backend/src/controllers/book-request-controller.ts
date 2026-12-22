import { NextFunction, Request, Response } from 'express';
import { BookRequestService } from '../services/book-request-service';
import { ApiResponse } from '../types/api';
import { BookRequest } from '../types/book-request';
import { parseCreateBookRequestInput } from '../validators/book-request-validator';

export class BookRequestController {
  private readonly bookRequestService: BookRequestService;

  public constructor(bookRequestService: BookRequestService) {
    this.bookRequestService = bookRequestService;
  }

  public getBookRequests = async (_request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const bookRequests = await this.bookRequestService.getBookRequests();
      const payload: ApiResponse<BookRequest[]> = {
        isSuccess: true,
        data: bookRequests
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public createBookRequest = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const bookRequestInput = parseCreateBookRequestInput(request.body);
      const createdBookRequest = await this.bookRequestService.createBookRequest(bookRequestInput);
      const payload: ApiResponse<BookRequest> = {
        isSuccess: true,
        data: createdBookRequest,
        message: 'Book request received successfully.'
      };
      response.status(201).json(payload);
    } catch (error) {
      next(error);
    }
  };
}
