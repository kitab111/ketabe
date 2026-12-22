import type { ModalPanelProps } from '@types-app/component';
import { escapeHtmlText } from '@app/dom/html-escaping';
import { IconButton } from './icon-button';

export function ModalPanel(props: ModalPanelProps): string {
  return `
    <div class="modal" id="${escapeHtmlText(props.modalId)}">
      <div class="panel">
        <div class="panelhead">
          <h2>${escapeHtmlText(props.title)}</h2>
          ${IconButton({
            symbol: '×',
            title: props.closeButtonTitle ?? 'إغلاق',
            dataAttributes: {
              action: 'close-modal',
              'modal-id': props.modalId
            }
          })}
        </div>
        ${props.bodyHtml}
      </div>
    </div>
  `;
}
