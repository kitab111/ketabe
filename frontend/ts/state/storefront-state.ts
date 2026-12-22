import type { StorefrontState } from '@types-app/component';
import { loadStoredCartItems } from '@app/storage/cart-storage';
import { loadOfferBarVisibilityPreference } from '@app/storage/offer-visibility-storage';

export const storefrontState: StorefrontState = {
  books: [],
  offers: [],
  activeOffers: [],
  cartItems: loadStoredCartItems(),
  activeFilter: 'all',
  searchQuery: '',
  isOfferBarVisible: loadOfferBarVisibilityPreference(),
  isAdminAuthenticated: false,
  logoClickCount: 0,
  editingBookId: null
};
