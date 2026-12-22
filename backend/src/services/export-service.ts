import { BookRepository } from '../repositories/interfaces/book-repository';
import { OfferRepository } from '../repositories/interfaces/offer-repository';
import { Book } from '../types/book';
import { Offer } from '../types/offer';

export interface CatalogExportSnapshot {
  exportedAt: string;
  books: Book[];
  offers: Offer[];
  isOfferBarVisible: boolean;
}

export class ExportService {
  private readonly bookRepository: BookRepository;
  private readonly offerRepository: OfferRepository;

  public constructor(bookRepository: BookRepository, offerRepository: OfferRepository) {
    this.bookRepository = bookRepository;
    this.offerRepository = offerRepository;
  }

  public async buildCatalogSnapshot(): Promise<CatalogExportSnapshot> {
    const [books, offers, isOfferBarVisible] = await Promise.all([
      this.bookRepository.findAllBooks({}),
      this.offerRepository.findAllOffers(),
      this.offerRepository.getOfferBarVisibility()
    ]);

    return {
      exportedAt: new Date().toISOString(),
      books,
      offers,
      isOfferBarVisible
    };
  }
}
