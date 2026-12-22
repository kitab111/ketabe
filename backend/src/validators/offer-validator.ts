import { ApplicationError } from '../types/api';
import { CreateOfferInput, OfferKind } from '../types/offer';

const allowedOfferKinds: ReadonlySet<OfferKind> = new Set([
  'عرض عام',
  'توصيل مجاني',
  'خصم على التوصيل',
  'خصم على الكتب'
]);

const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseOfferKind(rawKind: unknown): OfferKind {
  if (typeof rawKind !== 'string' || !allowedOfferKinds.has(rawKind as OfferKind)) {
    throw new ApplicationError('Invalid offer kind value.', 400);
  }

  return rawKind as OfferKind;
}

function parseOptionalIsoDate(rawDate: unknown, fieldLabel: string): string {
  if (rawDate === undefined || rawDate === null || rawDate === '') {
    return '';
  }

  if (typeof rawDate !== 'string' || !isoDatePattern.test(rawDate.trim())) {
    throw new ApplicationError(`${fieldLabel} must use YYYY-MM-DD format.`, 400);
  }

  return rawDate.trim();
}

export function parseCreateOfferInput(payload: unknown): CreateOfferInput {
  if (!isRecord(payload)) {
    throw new ApplicationError('Invalid offer request body.', 400);
  }

  const text = typeof payload.text === 'string' ? payload.text.trim() : '';
  if (text === '') {
    throw new ApplicationError('Offer text is required.', 400);
  }

  const areas = typeof payload.areas === 'string' ? payload.areas.trim() : '';
  const startDate = parseOptionalIsoDate(payload.startDate, 'Start date');
  const endDate = parseOptionalIsoDate(payload.endDate, 'End date');

  if (startDate !== '' && endDate !== '' && startDate > endDate) {
    throw new ApplicationError('Offer start date cannot be after end date.', 400);
  }

  return {
    text,
    kind: parseOfferKind(payload.kind ?? 'عرض عام'),
    areas,
    startDate,
    endDate
  };
}

export function parseOfferVisibilityInput(payload: unknown): boolean {
  if (!isRecord(payload) || typeof payload.isVisible !== 'boolean') {
    throw new ApplicationError('Field "isVisible" must be a boolean.', 400);
  }

  return payload.isVisible;
}
