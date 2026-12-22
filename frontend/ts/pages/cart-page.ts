import {
  checkoutCartItems,
  removeCartItemAtIndex,
  renderCartContents,
  updateCartBadgeCount
} from '@app/controllers/cart-controller';
import { buildCartInnerMarkup } from '@app/templates/panel-templates';
import { mountSharedBrandLogos } from '@app/templates/shared-layout';

export function initializeCartPage(): void {
  mountSharedBrandLogos();

  const cartPageMount = document.getElementById('cartPageMount');
  if (cartPageMount) {
    cartPageMount.innerHTML = buildCartInnerMarkup();
  }

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    void checkoutCartItems();
  });

  document.getElementById('cartItems')?.addEventListener('click', (event) => {
    const removeButton = (event.target as HTMLElement).closest<HTMLButtonElement>(
      'button[data-action="remove-cart-item"]'
    );
    const rawItemIndex = removeButton?.dataset.itemId;
    if (rawItemIndex !== undefined) {
      removeCartItemAtIndex(Number.parseInt(rawItemIndex, 10));
    }
  });

  updateCartBadgeCount();
  renderCartContents();
}
