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

export interface CreateOfferInput {
  text: string;
  kind: OfferKind;
  areas: string;
  startDate: string;
  endDate: string;
}

export interface OfferVisibilityState {
  isVisible: boolean;
}
