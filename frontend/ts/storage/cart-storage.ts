import type { CartItem } from '@types-app/cart';

const CART_STORAGE_KEY = 'ketabiCart';

function isValidCartItem(candidate: unknown): candidate is CartItem {
  if (typeof candidate !== 'object' || candidate === null) {
    return false;
  }

  const record = candidate as Record<string, unknown>;
  return (
    typeof record.bookId === 'string' &&
    typeof record.title === 'string' &&
    (record.type === 'new' || record.type === 'used') &&
    typeof record.priceUsd === 'number'
  );
}

export function loadStoredCartItems(): CartItem[] {
  try {
    const rawValue = localStorage.getItem(CART_STORAGE_KEY);
    if (!rawValue) {
      return [];
    }

    const parsedValue: unknown = JSON.parse(rawValue);
    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter(isValidCartItem);
  } catch {
    return [];
  }
}

export function saveStoredCartItems(cartItems: CartItem[]): void {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
}
