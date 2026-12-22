import { v4 as generateUuid } from 'uuid';
import { CreateOfferInput, Offer } from '../../types/offer';
import { OfferRepository } from '../interfaces/offer-repository';

export class InMemoryOfferRepository implements OfferRepository {
  private offers: Offer[];
  private isOfferBarVisible: boolean;

  public constructor(initialOffers: Offer[]) {
    this.offers = initialOffers.map((offer) => ({ ...offer }));
    this.isOfferBarVisible = true;
  }

  public async findAllOffers(): Promise<Offer[]> {
    return this.offers.map((offer) => ({ ...offer }));
  }

  public async findOfferById(offerId: string): Promise<Offer | null> {
    const matchedOffer = this.offers.find((offer) => offer.id === offerId);
    return matchedOffer ? { ...matchedOffer } : null;
  }

  public async createOffer(input: CreateOfferInput): Promise<Offer> {
    const newOffer: Offer = {
      id: generateUuid(),
      text: input.text,
      kind: input.kind,
      areas: input.areas,
      startDate: input.startDate,
      endDate: input.endDate,
      createdAt: new Date().toISOString()
    };

    this.offers.push(newOffer);
    this.isOfferBarVisible = true;
    return { ...newOffer };
  }

  public async deleteOffer(offerId: string): Promise<boolean> {
    const initialLength = this.offers.length;
    this.offers = this.offers.filter((offer) => offer.id !== offerId);
    return this.offers.length < initialLength;
  }

  public async getOfferBarVisibility(): Promise<boolean> {
    return this.isOfferBarVisible;
  }

  public async setOfferBarVisibility(isVisible: boolean): Promise<boolean> {
    this.isOfferBarVisible = isVisible;
    return this.isOfferBarVisible;
  }
}
