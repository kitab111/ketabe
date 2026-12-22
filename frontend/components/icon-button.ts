import type { IconButtonProps } from '@types-app/component';
import { escapeHtmlText, serializeDataAttributes } from '@app/dom/html-escaping';

export function IconButton(props: IconButtonProps): string {
  const idAttribute = props.id ? `id="${escapeHtmlText(props.id)}"` : '';
  const ariaLabel = props.ariaLabel ?? props.title;
  const dataAttributeString = serializeDataAttributes(props.dataAttributes);

  return `<button ${idAttribute} class="iconbtn" type="button" title="${escapeHtmlText(props.title)}" aria-label="${escapeHtmlText(ariaLabel)}" ${dataAttributeString}>${escapeHtmlText(props.symbol)}</button>`;
}
