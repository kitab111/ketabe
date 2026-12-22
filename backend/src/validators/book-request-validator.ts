import { ApplicationError } from '../types/api';
import { CreateBookRequestInput } from '../types/book-request';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseCreateBookRequestInput(payload: unknown): CreateBookRequestInput {
  if (!isRecord(payload)) {
    throw new ApplicationError('Invalid book request body.', 400);
  }

  const bookTitle = typeof payload.bookTitle === 'string' ? payload.bookTitle.trim() : '';
  if (bookTitle === '') {
    throw new ApplicationError('Requested book title is required.', 400);
  }

  const phoneNumber = typeof payload.phoneNumber === 'string' ? payload.phoneNumber.trim() : '';
  if (phoneNumber === '') {
    throw new ApplicationError('Contact phone number is required.', 400);
  }

  return {
    bookTitle,
    author: typeof payload.author === 'string' ? payload.author.trim() : '',
    phoneNumber,
    area: typeof payload.area === 'string' ? payload.area.trim() : '',
    note: typeof payload.note === 'string' ? payload.note.trim() : ''
  };
}
