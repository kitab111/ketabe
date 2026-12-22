const OFFER_VISIBILITY_STORAGE_KEY = 'ketabiOfferVisible';

export function loadOfferBarVisibilityPreference(): boolean {
  return localStorage.getItem(OFFER_VISIBILITY_STORAGE_KEY) !== 'false';
}

export function saveOfferBarVisibilityPreference(isVisible: boolean): void {
  localStorage.setItem(OFFER_VISIBILITY_STORAGE_KEY, String(isVisible));
}
