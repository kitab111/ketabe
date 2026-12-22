import type { ApiRequestOptions } from '@types-app/api';
import type { CatalogExportSnapshot, CreateOfferPayload, Offer, OfferVisibilityResponse } from '@types-app/offer';
import { sendDeleteRequest, sendGetRequest, sendPatchRequest, sendPostRequest } from './api-client';
import { API_ROUTES } from './api-routes';

export function getOffers(requestOptions?: ApiRequestOptions): Promise<Offer[]> {
  return sendGetRequest<Offer[]>(API_ROUTES.offers.list, requestOptions);
}

export function getActiveOffers(requestOptions?: ApiRequestOptions): Promise<Offer[]> {
  return sendGetRequest<Offer[]>(API_ROUTES.offers.active, {
    shouldIncludeCredentials: false,
    ...requestOptions
  });
}

export function createOffer(
  payload: CreateOfferPayload,
  requestOptions?: ApiRequestOptions
): Promise<Offer> {
  return sendPostRequest<Offer, CreateOfferPayload>(
    API_ROUTES.offers.create,
    payload,
    requestOptions
  );
}

export function deleteOffer(
  offerId: string,
  requestOptions?: ApiRequestOptions
): Promise<null> {
  return sendDeleteRequest<null>(API_ROUTES.offers.byId(offerId), requestOptions);
}

export function getOfferVisibility(
  requestOptions?: ApiRequestOptions
): Promise<OfferVisibilityResponse> {
  return sendGetRequest<OfferVisibilityResponse>(API_ROUTES.offers.visibility, {
    shouldIncludeCredentials: false,
    ...requestOptions
  });
}

export function updateOfferVisibility(
  isVisible: boolean,
  requestOptions?: ApiRequestOptions
): Promise<OfferVisibilityResponse> {
  return sendPatchRequest<OfferVisibilityResponse, { isVisible: boolean }>(
    API_ROUTES.offers.visibility,
    { isVisible },
    requestOptions
  );
}

export function getCatalogExport(
  requestOptions?: ApiRequestOptions
): Promise<CatalogExportSnapshot> {
  return sendGetRequest<CatalogExportSnapshot>(API_ROUTES.exports.catalog, requestOptions);
}
