import { siteConfig } from '@app/config/site-config';

let activeToastTimerId: number | null = null;

export function showToastNotification(message: string): void {
  const toastElement = document.getElementById('toast');
  if (!toastElement) {
    return;
  }

  toastElement.textContent = message;
  toastElement.classList.add('show');

  if (activeToastTimerId !== null) {
    window.clearTimeout(activeToastTimerId);
  }

  activeToastTimerId = window.setTimeout(() => {
    toastElement.classList.remove('show');
    activeToastTimerId = null;
  }, siteConfig.toastDurationMs);
}
