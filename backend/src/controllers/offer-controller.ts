import { NextFunction, Request, Response } from 'express';
import { OfferService } from '../services/offer-service';
import { ApiResponse } from '../types/api';
import { Offer, OfferVisibilityState } from '../types/offer';
import { parseCreateOfferInput, parseOfferVisibilityInput } from '../validators/offer-validator';

export class OfferController {
  private readonly offerService: OfferService;

  public constructor(offerService: OfferService) {
    this.offerService = offerService;
  }

  public getOffers = async (_request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const offers = await this.offerService.getOffers();
      const payload: ApiResponse<Offer[]> = {
        isSuccess: true,
        data: offers
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public getActiveOffers = async (_request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const activeOffers = await this.offerService.getActiveOffers();
      const payload: ApiResponse<Offer[]> = {
        isSuccess: true,
        data: activeOffers
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public createOffer = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const offerInput = parseCreateOfferInput(request.body);
      const createdOffer = await this.offerService.createOffer(offerInput);
      const payload: ApiResponse<Offer> = {
        isSuccess: true,
        data: createdOffer,
        message: 'Offer created successfully.'
      };
      response.status(201).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public deleteOffer = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      await this.offerService.deleteOffer(request.params.offerId);
      const payload: ApiResponse<null> = {
        isSuccess: true,
        data: null,
        message: 'Offer deleted successfully.'
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public getOfferVisibility = async (_request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const visibilityState = await this.offerService.getOfferVisibility();
      const payload: ApiResponse<OfferVisibilityState> = {
        isSuccess: true,
        data: visibilityState
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public updateOfferVisibility = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const isVisible = parseOfferVisibilityInput(request.body);
      const visibilityState = await this.offerService.updateOfferVisibility(isVisible);
      const payload: ApiResponse<OfferVisibilityState> = {
        isSuccess: true,
        data: visibilityState,
        message: 'Offer bar visibility updated.'
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };
}
