import { OfferRepository } from '../repositories/interfaces/offer-repository';
import { ApplicationError } from '../types/api';
import { CreateOfferInput, Offer, OfferVisibilityState } from '../types/offer';
import { assertValidUuid } from '../validators/uuid-validator';

function isOfferActiveOnDate(offer: Offer, currentIsoDate: string): boolean {
  const isAfterStart = !offer.startDate || offer.startDate <= currentIsoDate;
  const isBeforeEnd = !offer.endDate || offer.endDate >= currentIsoDate;
  return isAfterStart && isBeforeEnd;
}

export class OfferService {
  private readonly offerRepository: OfferRepository;

  public constructor(offerRepository: OfferRepository) {
    this.offerRepository = offerRepository;
  }

  public async getOffers(): Promise<Offer[]> {
    return this.offerRepository.findAllOffers();
  }

  public async getActiveOffers(): Promise<Offer[]> {
    const allOffers = await this.offerRepository.findAllOffers();
    const currentIsoDate = new Date().toISOString().slice(0, 10);
    return allOffers.filter((offer) => isOfferActiveOnDate(offer, currentIsoDate));
  }

  public async createOffer(input: CreateOfferInput): Promise<Offer> {
    return this.offerRepository.createOffer(input);
  }

  public async deleteOffer(offerId: string): Promise<void> {
    assertValidUuid(offerId, 'offer');

    const wasDeleted = await this.offerRepository.deleteOffer(offerId);
    if (!wasDeleted) {
      throw new ApplicationError('Offer not found.', 404);
    }
  }

  public async getOfferVisibility(): Promise<OfferVisibilityState> {
    const isVisible = await this.offerRepository.getOfferBarVisibility();
    return { isVisible };
  }

  public async updateOfferVisibility(isVisible: boolean): Promise<OfferVisibilityState> {
    const updatedVisibility = await this.offerRepository.setOfferBarVisibility(isVisible);
    return { isVisible: updatedVisibility };
  }
}
