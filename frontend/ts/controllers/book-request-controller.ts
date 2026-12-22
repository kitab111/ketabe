import { showToastNotification } from '@components/toast-notification';
import type { CreateBookRequestPayload } from '@types-app/book-request';
import { extractApiErrorMessage } from '@app/api/api-client';
import { createBookRequest } from '@app/api/book-request-api';
import {
  buildWhatsAppBookRequestUrl,
  openExternalWhatsAppUrl
} from '@app/services/whatsapp-service';

function extractBookRequestPayload(formElement: HTMLFormElement): CreateBookRequestPayload {
  const formData = new FormData(formElement);

  return {
    bookTitle: String(formData.get('book') ?? '').trim(),
    author: String(formData.get('author') ?? '').trim(),
    phoneNumber: String(formData.get('phone') ?? '').trim(),
    area: String(formData.get('area') ?? '').trim(),
    note: String(formData.get('note') ?? '').trim()
  };
}

export async function handleBookRequestSubmit(event: SubmitEvent): Promise<void> {
  event.preventDefault();
  const formElement = event.currentTarget as HTMLFormElement;
  const payload = extractBookRequestPayload(formElement);
  let requestReferenceId: string | undefined;

  try {
    const createdRequest = await createBookRequest(payload);
    requestReferenceId = createdRequest.id;
    showToastNotification('تم حفظ طلبك بنجاح');
  } catch (error) {
    showToastNotification(
      extractApiErrorMessage(error, 'تعذّر حفظ الطلب في الخادم، سيتم فتح واتساب مباشرة.')
    );
  }

  const whatsAppUrl = buildWhatsAppBookRequestUrl(payload, requestReferenceId);
  openExternalWhatsAppUrl(whatsAppUrl);
  formElement.reset();
}
