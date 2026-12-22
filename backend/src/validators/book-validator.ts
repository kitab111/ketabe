import { ApplicationError } from '../types/api';
import { BookConditionType, CreateBookInput, UpdateBookInput } from '../types/book';

const allowedBookTypes: ReadonlySet<BookConditionType> = new Set(['new', 'used']);
const safeImageUrlPattern = /^(https?:\/\/|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseOptionalPriceUsd(rawPrice: unknown): number | null {
  if (rawPrice === null || rawPrice === undefined || rawPrice === '') {
    return null;
  }

  const parsedPrice = Number(rawPrice);
  if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
    throw new ApplicationError('Book price must be a non-negative number or null.', 400);
  }

  return parsedPrice;
}

function parseBookConditionType(rawType: unknown): BookConditionType {
  if (typeof rawType !== 'string' || !allowedBookTypes.has(rawType as BookConditionType)) {
    throw new ApplicationError('Book type must be either "new" or "used".', 400);
  }

  return rawType as BookConditionType;
}

function parseImageUrl(rawImageUrl: unknown): string {
  if (rawImageUrl === undefined || rawImageUrl === null || rawImageUrl === '') {
    return '';
  }

  if (typeof rawImageUrl !== 'string') {
    throw new ApplicationError('Book image URL must be a string.', 400);
  }

  const trimmedImageUrl = rawImageUrl.trim();
  if (trimmedImageUrl !== '' && !safeImageUrlPattern.test(trimmedImageUrl)) {
    throw new ApplicationError('Book image must be a valid HTTP(S) URL or base64 image data URI.', 400);
  }

  return trimmedImageUrl;
}

export function parseCreateBookInput(payload: unknown): CreateBookInput {
  if (!isRecord(payload)) {
    throw new ApplicationError('Invalid book request body.', 400);
  }

  const title = typeof payload.title === 'string' ? payload.title.trim() : '';
  if (title === '') {
    throw new ApplicationError('Book title is required.', 400);
  }

  const author = typeof payload.author === 'string' ? payload.author.trim() : '';
  const condition = typeof payload.condition === 'string' ? payload.condition.trim() : '';

  return {
    title,
    author,
    priceUsd: parseOptionalPriceUsd(payload.priceUsd),
    type: parseBookConditionType(payload.type),
    condition: condition || 'الحالة غير محددة',
    imageUrl: parseImageUrl(payload.imageUrl)
  };
}

export function parseUpdateBookInput(payload: unknown): UpdateBookInput {
  if (!isRecord(payload)) {
    throw new ApplicationError('Invalid book update body.', 400);
  }

  const updateInput: UpdateBookInput = {};

  if (payload.title !== undefined) {
    const trimmedTitle = typeof payload.title === 'string' ? payload.title.trim() : '';
    if (trimmedTitle === '') {
      throw new ApplicationError('Book title cannot be empty.', 400);
    }
    updateInput.title = trimmedTitle;
  }

  if (payload.author !== undefined) {
    updateInput.author = typeof payload.author === 'string' ? payload.author.trim() : '';
  }

  if (payload.priceUsd !== undefined) {
    updateInput.priceUsd = parseOptionalPriceUsd(payload.priceUsd);
  }

  if (payload.type !== undefined) {
    updateInput.type = parseBookConditionType(payload.type);
  }

  if (payload.condition !== undefined) {
    const trimmedCondition = typeof payload.condition === 'string' ? payload.condition.trim() : '';
    updateInput.condition = trimmedCondition || 'الحالة غير محددة';
  }

  if (payload.imageUrl !== undefined) {
    updateInput.imageUrl = parseImageUrl(payload.imageUrl);
  }

  return updateInput;
}
