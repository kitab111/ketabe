import { ListRow } from '@components/list-row';
import { showToastNotification } from '@components/toast-notification';
import type { CartItem } from '@types-app/cart';
import { extractApiErrorMessage } from '@app/api/api-client';
import { createOrder } from '@app/api/order-api';
import { storefrontState } from '@app/state/storefront-state';
import { saveStoredCartItems } from '@app/storage/cart-storage';
import { buildWhatsAppOrderUrl, openExternalWhatsAppUrl } from '@app/services/whatsapp-service';

export function calculateCartTotalUsd(cartItems: CartItem[]): number {
  return cartItems.reduce((totalUsd, cartItem) => totalUsd + cartItem.priceUsd, 0);
}

export function updateCartBadgeCount(): void {
  const cartCountElement = document.getElementById('cartCount');
  if (cartCountElement) {
    cartCountElement.textContent = String(storefrontState.cartItems.length);
  }
}

function persistCartChanges(): void {
  saveStoredCartItems(storefrontState.cartItems);
  updateCartBadgeCount();
}

export function addBookToCart(bookId: string): void {
  const book = storefrontState.books.find((candidateBook) => candidateBook.id === bookId);
  if (!book || book.priceUsd === null) {
    return;
  }

  const cartItem: CartItem = {
    bookId: book.id,
    title: book.title,
    type: book.type,
    priceUsd: book.priceUsd
  };

  storefrontState.cartItems.push(cartItem);
  persistCartChanges();
  showToastNotification(`تمت إضافة "${book.title}" للسلة`);
}

export function removeCartItemAtIndex(itemIndex: number): void {
  if (itemIndex < 0 || itemIndex >= storefrontState.cartItems.length) {
    return;
  }

  storefrontState.cartItems.splice(itemIndex, 1);
  persistCartChanges();
  renderCartContents();
}

export function renderCartContents(): void {
  const cartItemsElement = document.getElementById('cartItems');
  const cartTotalBoxElement = document.getElementById('cartTotalBox');
  const cartTotalElement = document.getElementById('cartTotal');
  const checkoutButtonElement = document.getElementById('checkoutBtn');

  if (!cartItemsElement || !cartTotalBoxElement || !cartTotalElement || !checkoutButtonElement) {
    return;
  }

  if (storefrontState.cartItems.length === 0) {
    cartItemsElement.innerHTML = '<p class="cart-empty-message">السلة فارغة حالياً.</p>';
    cartTotalBoxElement.style.display = 'none';
    checkoutButtonElement.style.display = 'none';
    return;
  }

  const totalUsd = calculateCartTotalUsd(storefrontState.cartItems);
  cartItemsElement.innerHTML = storefrontState.cartItems
    .map((cartItem, itemIndex) =>
      ListRow({
        primaryText: cartItem.title,
        secondaryText: cartItem.type === 'used' ? 'مستعمل' : 'جديد',
        valueText: `${cartItem.priceUsd}$`,
        actions: [
          {
            label: '✕',
            title: 'حذف',
            actionName: 'remove-cart-item',
            itemId: String(itemIndex),
            isDanger: true
          }
        ]
      })
    )
    .join('');

  cartTotalElement.textContent = `${totalUsd}$`;
  cartTotalBoxElement.style.display = 'flex';
  checkoutButtonElement.style.display = 'block';
}

export function openCartModal(): void {
  renderCartContents();
  document.getElementById('cartModal')?.classList.add('show');
}

export async function checkoutCartItems(): Promise<void> {
  if (storefrontState.cartItems.length === 0) {
    return;
  }

  const totalUsd = calculateCartTotalUsd(storefrontState.cartItems);
  let orderReferenceId: string | undefined;

  try {
    const createdOrder = await createOrder({ items: storefrontState.cartItems });
    orderReferenceId = createdOrder.id;
    showToastNotification('تم تسجيل الطلب بنجاح');
  } catch (error) {
    showToastNotification(
      extractApiErrorMessage(error, 'تعذّر حفظ الطلب في الخادم، سيتم فتح واتساب مباشرة.')
    );
  }

  const whatsAppUrl = buildWhatsAppOrderUrl(
    storefrontState.cartItems,
    totalUsd,
    orderReferenceId
  );
  openExternalWhatsAppUrl(whatsAppUrl);
}
