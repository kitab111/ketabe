import type { CreateBookRequestPayload } from '@types-app/book-request';
import type { CartItem } from '@types-app/cart';
import { siteConfig } from '@app/config/site-config';

function buildWhatsAppBaseUrl(): string {
  return `https://wa.me/${siteConfig.whatsAppNumber}?text=`;
}

export function buildWhatsAppOrderUrl(
  cartItems: CartItem[],
  totalUsd: number,
  orderReferenceId?: string
): string {
  const itemLines = cartItems.map(
    (cartItem) => `- ${encodeURIComponent(cartItem.title)} (${cartItem.priceUsd}$)`
  );
  const referenceLine = orderReferenceId
    ? `%0Aرقم الطلب: ${encodeURIComponent(orderReferenceId)}`
    : '';
  const message =
    `مرحباً مكتبة كتابي، أود طلب الكتب التالية:%0A${itemLines.join('%0A')}` +
    `%0A%0Aالمجموع التقريبي: ${totalUsd}$${referenceLine}`;

  return `${buildWhatsAppBaseUrl()}${message}`;
}

export function buildWhatsAppBookRequestUrl(
  payload: CreateBookRequestPayload,
  requestReferenceId?: string
): string {
  const referenceLine = requestReferenceId
    ? `%0Aرقم الطلب: ${encodeURIComponent(requestReferenceId)}`
    : '';
  const message =
    'مرحباً مكتبة كتابي، أود طلب تأمين كتاب غير متوفر:' +
    `%0Aاسم الكتاب: ${encodeURIComponent(payload.bookTitle)}` +
    `%0Aالمؤلف: ${encodeURIComponent(payload.author)}` +
    `%0Aرقم الهاتف: ${encodeURIComponent(payload.phoneNumber)}` +
    `%0Aالمنطقة: ${encodeURIComponent(payload.area)}` +
    `%0Aملاحظات: ${encodeURIComponent(payload.note)}${referenceLine}`;

  return `${buildWhatsAppBaseUrl()}${message}`;
}

export function openExternalWhatsAppUrl(url: string): void {
  window.open(url, '_blank', 'noopener,noreferrer');
}
