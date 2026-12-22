import type { BrandLogoProps } from '@types-app/component';
import { escapeHtmlText } from '@app/dom/html-escaping';

export function BrandLogo(props: BrandLogoProps = {}): string {
  const elementIdAttribute = props.id ? `id="${escapeHtmlText(props.id)}"` : '';
  const colorModifierClass = props.isInvertedColor ? ' brand--inverted' : '';
  const logoContent = `
    <span class="brandmark">ك</span>
    <span>
      <strong>كتابي</strong>
      <small>مكتبة لكل حكاية</small>
    </span>
  `;

  if (props.href) {
    return `<a class="brand${colorModifierClass}" href="${escapeHtmlText(props.href)}" ${elementIdAttribute}>${logoContent}</a>`;
  }

  return `<div class="brand${colorModifierClass}" ${elementIdAttribute}>${logoContent}</div>`;
}
