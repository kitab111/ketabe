import type { ListRowActionProps, ListRowProps } from '@types-app/component';
import { escapeHtmlText } from '@app/dom/html-escaping';

function renderRowActionButton(action: ListRowActionProps): string {
  const dangerClass = action.isDanger ? 'class="danger-action"' : '';
  const titleAttribute = action.title ? `title="${escapeHtmlText(action.title)}"` : '';
  return `<button type="button" ${dangerClass} ${titleAttribute} data-action="${escapeHtmlText(action.actionName)}" data-item-id="${escapeHtmlText(action.itemId)}">${escapeHtmlText(action.label)}</button>`;
}

export function ListRow(props: ListRowProps): string {
  const secondaryHtml = props.secondaryText
    ? ` <small>(${escapeHtmlText(props.secondaryText)})</small>`
    : '';
  const valueHtml = props.valueText
    ? `<strong>${escapeHtmlText(props.valueText)}</strong>`
    : '';
  const actionsHtml = props.actions.map((action) => renderRowActionButton(action)).join('');

  return `
    <div class="adminrow">
      <span>${escapeHtmlText(props.primaryText)}${secondaryHtml}</span>
      <span class="adminrow__actions">${valueHtml}${actionsHtml}</span>
    </div>
  `;
}
