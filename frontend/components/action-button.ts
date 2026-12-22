import type { ActionButtonProps, ButtonVariant } from '@types-app/component';
import { escapeHtmlText, serializeDataAttributes } from '@app/dom/html-escaping';

function resolveButtonClassName(variant: ButtonVariant, isFullWidth: boolean): string {
  const baseClass = variant === 'small' ? 'smallbtn' : 'btn';
  const variantClass = variant === 'outline' || variant === 'light' ? ` ${variant}` : '';
  const widthClass = isFullWidth ? ' full-width' : '';
  return `${baseClass}${variantClass}${widthClass}`;
}

export function ActionButton(props: ActionButtonProps): string {
  const buttonType = props.type ?? 'button';
  const variant = props.variant ?? 'primary';
  const className = resolveButtonClassName(variant, props.isFullWidth ?? false);
  const idAttribute = props.id ? `id="${escapeHtmlText(props.id)}"` : '';
  const disabledAttribute = props.isDisabled ? 'disabled' : '';
  const dataAttributeString = serializeDataAttributes(props.dataAttributes);

  return `<button ${idAttribute} class="${className}" type="${buttonType}" ${disabledAttribute} ${dataAttributeString}>${escapeHtmlText(props.label)}</button>`;
}
