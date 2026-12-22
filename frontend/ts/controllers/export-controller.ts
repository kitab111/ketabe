import { showToastNotification } from '@components/toast-notification';
import { extractApiErrorMessage } from '@app/api/api-client';
import { getCatalogExport } from '@app/api/offer-api';

async function copyTextToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
  }
}

export async function generateCatalogExport(): Promise<void> {
  const exportOutputElement = document.getElementById('exportOutput') as HTMLTextAreaElement | null;

  try {
    const snapshot = await getCatalogExport();
    const formattedJson = JSON.stringify(snapshot, null, 2);

    if (exportOutputElement) {
      exportOutputElement.value = formattedJson;
      exportOutputElement.select();
    }

    await copyTextToClipboard(formattedJson);
    showToastNotification('تم نسخ نسخة البيانات المحدّثة إلى الحافظة!');
  } catch (error) {
    const errorMessage = extractApiErrorMessage(error, 'تعذّر تصدير البيانات من الخادم.');
    showToastNotification(errorMessage);
  }
}
