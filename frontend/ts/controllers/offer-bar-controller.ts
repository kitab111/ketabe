import { extractApiErrorMessage } from '@app/api/api-client';
import { getActiveOffers, getOfferVisibility } from '@app/api/offer-api';
import { siteConfig } from '@app/config/site-config';
import { escapeHtmlText } from '@app/dom/html-escaping';
import { storefrontState } from '@app/state/storefront-state';
import { saveOfferBarVisibilityPreference } from '@app/storage/offer-visibility-storage';

function resolveOfferBarText(): string {
  if (storefrontState.activeOffers.length > 0) {
    const latestOffer = storefrontState.activeOffers[storefrontState.activeOffers.length - 1];
    return latestOffer.text;
  }

  return siteConfig.defaultOfferMessage;
}

export function renderOfferBar(): void {
  const offerBarElement = document.getElementById('offerBar');
  if (!offerBarElement) {
    return;
  }

  offerBarElement.style.display = storefrontState.isOfferBarVisible ? 'block' : 'none';
  offerBarElement.innerHTML =
    `${escapeHtmlText(resolveOfferBarText())} ` +
    '<button type="button" id="hideOfferButton">إخفاء</button>';

  const hideOfferButton = document.getElementById('hideOfferButton');
  hideOfferButton?.addEventListener('click', hideOfferBar);
}

export function hideOfferBar(): void {
  storefrontState.isOfferBarVisible = false;
  saveOfferBarVisibilityPreference(false);

  const offerBarElement = document.getElementById('offerBar');
  if (offerBarElement) {
    offerBarElement.style.display = 'none';
  }
}

export async function refreshOfferBarFromApi(): Promise<void> {
  try {
    const [activeOffers, visibilityState] = await Promise.all([
      getActiveOffers(),
      getOfferVisibility()
    ]);

    storefrontState.activeOffers = activeOffers;
    if (!visibilityState.isVisible) {
      storefrontState.isOfferBarVisible = false;
    }
    renderOfferBar();
  } catch (error) {
    console.error(extractApiErrorMessage(error, 'Failed to load offer bar data.'));
    renderOfferBar();
  }
}
