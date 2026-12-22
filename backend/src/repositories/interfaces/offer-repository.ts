import { CreateOfferInput, Offer } from '../../types/offer';

export interface OfferRepository {
  findAllOffers(): Promise<Offer[]>;
  findOfferById(offerId: string): Promise<Offer | null>;
  createOffer(input: CreateOfferInput): Promise<Offer>;
  deleteOffer(offerId: string): Promise<boolean>;
  getOfferBarVisibility(): Promise<boolean>;
  setOfferBarVisibility(isVisible: boolean): Promise<boolean>;
}
