export type OfferKind =
  | 'عرض عام'
  | 'توصيل مجاني'
  | 'خصم على التوصيل'
  | 'خصم على الكتب';

export interface Offer {
  id: string;
  text: string;
  kind: OfferKind;
  areas: string;
  startDate: string;
  endDate: string;
  createdAt: string;
}

export interface CreateOfferPayload {
  text: string;
  kind: OfferKind;
  areas: string;
  startDate: string;
  endDate: string;
}

export interface OfferVisibilityResponse {
  isVisible: boolean;
}

export interface CatalogExportSnapshot {
  exportedAt: string;
  books: import('./book').Book[];
  offers: Offer[];
  isOfferBarVisible: boolean;
}
