import type { Book } from '@types-app/book';
import { escapeHtmlText } from '@app/dom/html-escaping';
import { ActionButton } from './action-button';

function resolveBookTypeLabel(book: Book): string {
  return book.type === 'used' ? 'مستعمل' : 'جديد';
}

function resolveBookPriceText(book: Book): string {
  if (book.priceUsd === null) {
    return 'السعر عند التواصل';
  }

  return `${escapeHtmlText(book.priceUsd)}$`;
}

function renderBookCover(book: Book): string {
  if (book.imageUrl) {
    return `<img src="${escapeHtmlText(book.imageUrl)}" alt="غلاف ${escapeHtmlText(book.title)}" loading="lazy">`;
  }

  return `<div class="coverplaceholder">${escapeHtmlText(book.title)}</div>`;
}

export function BookCard(book: Book): string {
  const canAddToCart = book.priceUsd !== null;
  const conditionText = book.condition || 'الحالة غير محددة';

  return `
    <article class="card">
      <div class="cover">
        ${renderBookCover(book)}
        <span class="tag">${resolveBookTypeLabel(book)}</span>
      </div>
      <div class="details">
        <h3>${escapeHtmlText(book.title)}</h3>
        <div class="author">${escapeHtmlText(book.author)}</div>
        <div class="condition">${escapeHtmlText(conditionText)}</div>
        <div class="cardbottom">
          <span class="price">${resolveBookPriceText(book)}</span>
          ${ActionButton({
            label: 'أضف للسلة',
            variant: 'small',
            isDisabled: !canAddToCart,
            dataAttributes: {
              action: 'add-to-cart',
              'book-id': book.id
            }
          })}
        </div>
      </div>
    </article>
  `;
}
