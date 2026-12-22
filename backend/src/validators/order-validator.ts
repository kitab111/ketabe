import { validate as validateUuidValue } from 'uuid';
import { ApplicationError } from '../types/api';
import { BookConditionType } from '../types/book';
import { CreateOrderInput, CreateOrderItemInput } from '../types/order';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseOrderItem(rawItem: unknown): CreateOrderItemInput {
  if (!isRecord(rawItem)) {
    throw new ApplicationError('Each order item must be an object.', 400);
  }

  const bookId = typeof rawItem.bookId === 'string' ? rawItem.bookId.trim() : '';
  if (!validateUuidValue(bookId)) {
    throw new ApplicationError('Each order item must include a valid UUID bookId.', 400);
  }

  const title = typeof rawItem.title === 'string' ? rawItem.title.trim() : '';
  if (title === '') {
    throw new ApplicationError('Each order item must include a book title.', 400);
  }

  const bookType = rawItem.type;
  if (bookType !== 'new' && bookType !== 'used') {
    throw new ApplicationError('Each order item type must be "new" or "used".', 400);
  }

  const priceUsd = Number(rawItem.priceUsd);
  if (!Number.isFinite(priceUsd) || priceUsd < 0) {
    throw new ApplicationError('Each order item priceUsd must be a non-negative number.', 400);
  }

  return {
    bookId,
    title,
    type: bookType as BookConditionType,
    priceUsd
  };
}

export function parseCreateOrderInput(payload: unknown): CreateOrderInput {
  if (!isRecord(payload) || !Array.isArray(payload.items) || payload.items.length === 0) {
    throw new ApplicationError('Order must include at least one item.', 400);
  }

  return {
    items: payload.items.map((rawItem) => parseOrderItem(rawItem))
  };
}
