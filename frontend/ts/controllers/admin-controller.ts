import { ListRow } from '@components/list-row';
import { showToastNotification } from '@components/toast-notification';
import type { Book, BookConditionType, CreateBookPayload } from '@types-app/book';
import type { AdminTabName } from '@types-app/component';
import type { CreateOfferPayload, OfferKind } from '@types-app/offer';
import { extractApiErrorMessage } from '@app/api/api-client';
import { createBook, deleteBook, updateBook } from '@app/api/book-api';
import { createOffer, deleteOffer, getOffers, updateOfferVisibility } from '@app/api/offer-api';
import { siteConfig } from '@app/config/site-config';
import { storefrontState } from '@app/state/storefront-state';
import { saveOfferBarVisibilityPreference } from '@app/storage/offer-visibility-storage';
import { authenticateAdminWithPassword, checkAdminAuthentication, signOutAdminSession } from './auth-controller';
import { loadBooksFromApi, renderBookCatalog } from './book-catalog-controller';
import { generateCatalogExport } from './export-controller';
import { closeModalById, openModalById } from './modal-controller';
import { refreshOfferBarFromApi, renderOfferBar } from './offer-bar-controller';

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const fileReader = new FileReader();
    fileReader.onload = () => resolve(String(fileReader.result ?? ''));
    fileReader.onerror = () => reject(new Error('Failed to read image file.'));
    fileReader.readAsDataURL(file);
  });
}

function getFormInputElement(formElement: HTMLFormElement, fieldName: string): HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement {
  return formElement.elements.namedItem(fieldName) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
}

function formatAdminBookPrice(book: Book): string {
  return book.priceUsd === null ? 'السعر غير محدد' : `${book.priceUsd}$`;
}

export function renderAdminBookList(): void {
  const adminBookListElement = document.getElementById('adminBookList');
  if (!adminBookListElement) {
    return;
  }

  adminBookListElement.innerHTML = storefrontState.books
    .map((book) =>
      ListRow({
        primaryText: `${book.title} — ${formatAdminBookPrice(book)}`,
        actions: [
          {
            label: 'تعديل',
            actionName: 'edit-book',
            itemId: book.id
          },
          {
            label: 'حذف',
            actionName: 'delete-book',
            itemId: book.id,
            isDanger: true
          }
        ]
      })
    )
    .join('');
}

export function renderAdminOfferList(): void {
  const adminOfferListElement = document.getElementById('offerAdminList');
  if (!adminOfferListElement) {
    return;
  }

  if (storefrontState.offers.length === 0) {
    adminOfferListElement.innerHTML = '<p class="notice">لم تتم إضافة عروض بعد.</p>';
    return;
  }

  adminOfferListElement.innerHTML = storefrontState.offers
    .map((offer) =>
      ListRow({
        primaryText: offer.text,
        secondaryText: `${offer.kind} — ${offer.areas || 'كل المناطق'}`,
        actions: [
          {
            label: 'حذف',
            actionName: 'delete-offer',
            itemId: offer.id,
            isDanger: true
          }
        ]
      })
    )
    .join('');
}

export async function refreshAdminData(): Promise<void> {
  try {
    const [, offers] = await Promise.all([loadBooksFromApi(), getOffers()]);
    storefrontState.offers = offers;
    renderAdminBookList();
    renderAdminOfferList();
  } catch (error) {
    showToastNotification(extractApiErrorMessage(error, 'تعذّر تحميل بيانات الإدارة.'));
  }
}

export function switchAdminTab(selectedTab: AdminTabName): void {
  document.querySelectorAll<HTMLButtonElement>('.tab').forEach((tabButton) => {
    tabButton.classList.toggle('active', tabButton.dataset.tab === selectedTab);
  });

  document.querySelectorAll<HTMLElement>('.admincontent').forEach((panelElement) => {
    panelElement.classList.toggle('active', panelElement.id === `admin-${selectedTab}`);
  });
}

export function revealAdminFloatingButton(): void {
  document.getElementById('adminBtn')?.classList.add('show');
}

export function handleBrandLogoClick(): void {
  storefrontState.logoClickCount += 1;
  if (storefrontState.logoClickCount >= siteConfig.adminUnlockClickThreshold) {
    revealAdminFloatingButton();
    showToastNotification('تم تفعيل زر الإدارة');
  }
}

export function toggleAdminAuthView(isAuthenticated: boolean): void {
  const loginSection = document.getElementById('adminLoginSection');
  const dashboardSection = document.getElementById('adminDashboardSection');
  const logoutButton = document.getElementById('adminLogoutBtn');

  loginSection?.classList.toggle('is-hidden', isAuthenticated);
  dashboardSection?.classList.toggle('is-hidden', !isAuthenticated);
  logoutButton?.classList.toggle('is-hidden', !isAuthenticated);
}

export async function openAdminModal(): Promise<void> {
  const isAuthenticated = await checkAdminAuthentication();
  toggleAdminAuthView(isAuthenticated);
  openModalById('adminModal');

  if (isAuthenticated) {
    await refreshAdminData();
  }
}

export async function handleAdminLoginSubmit(event: SubmitEvent): Promise<void> {
  event.preventDefault();
  const formElement = event.currentTarget as HTMLFormElement;
  const passwordInput = getFormInputElement(formElement, 'password') as HTMLInputElement;
  const isSuccess = await authenticateAdminWithPassword(passwordInput.value);

  if (!isSuccess) {
    return;
  }

  formElement.reset();
  toggleAdminAuthView(true);
  await refreshAdminData();
}

export async function handleAdminLogoutClick(): Promise<void> {
  await signOutAdminSession();
  toggleAdminAuthView(false);
  closeModalById('adminModal');
}

export function populateBookFormForEditing(bookId: string): void {
  const book = storefrontState.books.find((candidateBook) => candidateBook.id === bookId);
  const productForm = document.getElementById('productForm') as HTMLFormElement | null;
  if (!book || !productForm) {
    return;
  }

  storefrontState.editingBookId = book.id;
  getFormInputElement(productForm, 'id').value = book.id;
  getFormInputElement(productForm, 'title').value = book.title;
  getFormInputElement(productForm, 'author').value = book.author;
  getFormInputElement(productForm, 'price').value = book.priceUsd === null ? '' : String(book.priceUsd);
  getFormInputElement(productForm, 'type').value = book.type;
  getFormInputElement(productForm, 'condition').value = book.condition;
  productForm.scrollIntoView({ behavior: 'smooth' });
}

async function extractBookFormPayload(formElement: HTMLFormElement): Promise<CreateBookPayload> {
  const existingBookId = getFormInputElement(formElement, 'id').value.trim();
  const existingBook = storefrontState.books.find((candidateBook) => candidateBook.id === existingBookId);
  const rawPrice = getFormInputElement(formElement, 'price').value.trim();
  const imageInput = getFormInputElement(formElement, 'image') as HTMLInputElement;
  const selectedFile = imageInput.files?.[0];

  const imageUrl = selectedFile
    ? await readFileAsDataUrl(selectedFile)
    : existingBook?.imageUrl ?? '';

  return {
    title: getFormInputElement(formElement, 'title').value.trim(),
    author: getFormInputElement(formElement, 'author').value.trim(),
    priceUsd: rawPrice === '' ? null : Number(rawPrice),
    type: getFormInputElement(formElement, 'type').value as BookConditionType,
    condition: getFormInputElement(formElement, 'condition').value.trim() || 'الحالة غير محددة',
    imageUrl
  };
}

export async function handleProductFormSubmit(event: SubmitEvent): Promise<void> {
  event.preventDefault();
  const formElement = event.currentTarget as HTMLFormElement;
  const editingBookId = getFormInputElement(formElement, 'id').value.trim();

  try {
    const bookPayload = await extractBookFormPayload(formElement);
    if (editingBookId) {
      const updatedBook = await updateBook(editingBookId, bookPayload);
      storefrontState.books = storefrontState.books.map((book) =>
        book.id === updatedBook.id ? updatedBook : book
      );
    } else {
      const createdBook = await createBook(bookPayload);
      storefrontState.books.unshift(createdBook);
    }

    storefrontState.editingBookId = null;
    formElement.reset();
    getFormInputElement(formElement, 'id').value = '';
    renderBookCatalog();
    renderAdminBookList();
    showToastNotification('تم حفظ الكتاب');
  } catch (error) {
    showToastNotification(extractApiErrorMessage(error, 'تعذّر حفظ بيانات الكتاب.'));
  }
}

export async function handleDeleteBookAction(bookId: string): Promise<void> {
  if (!window.confirm('هل تريد حذف هذا الكتاب؟')) {
    return;
  }

  try {
    await deleteBook(bookId);
    storefrontState.books = storefrontState.books.filter((book) => book.id !== bookId);
    renderBookCatalog();
    renderAdminBookList();
    showToastNotification('تم حذف الكتاب');
  } catch (error) {
    showToastNotification(extractApiErrorMessage(error, 'تعذّر حذف الكتاب.'));
  }
}

function extractOfferFormPayload(formElement: HTMLFormElement): CreateOfferPayload {
  return {
    text: getFormInputElement(formElement, 'text').value.trim(),
    kind: getFormInputElement(formElement, 'kind').value as OfferKind,
    areas: getFormInputElement(formElement, 'areas').value.trim(),
    startDate: getFormInputElement(formElement, 'start').value,
    endDate: getFormInputElement(formElement, 'end').value
  };
}

export async function handleOfferFormSubmit(event: SubmitEvent): Promise<void> {
  event.preventDefault();
  const formElement = event.currentTarget as HTMLFormElement;

  try {
    const offerPayload = extractOfferFormPayload(formElement);
    const createdOffer = await createOffer(offerPayload);
    storefrontState.offers.push(createdOffer);
    storefrontState.isOfferBarVisible = true;
    saveOfferBarVisibilityPreference(true);
    formElement.reset();
    await refreshOfferBarFromApi();
    renderAdminOfferList();
    showToastNotification('تم تفعيل العرض');
  } catch (error) {
    showToastNotification(extractApiErrorMessage(error, 'تعذّر حفظ العرض.'));
  }
}

export async function handleDeleteOfferAction(offerId: string): Promise<void> {
  try {
    await deleteOffer(offerId);
    storefrontState.offers = storefrontState.offers.filter((offer) => offer.id !== offerId);
    await refreshOfferBarFromApi();
    renderAdminOfferList();
    showToastNotification('تم حذف العرض');
  } catch (error) {
    showToastNotification(extractApiErrorMessage(error, 'تعذّر حذف العرض.'));
  }
}

export async function handleToggleOfferVisibility(): Promise<void> {
  const nextVisibility = !storefrontState.isOfferBarVisible;

  try {
    const visibilityState = await updateOfferVisibility(nextVisibility);
    storefrontState.isOfferBarVisible = visibilityState.isVisible;
    saveOfferBarVisibilityPreference(visibilityState.isVisible);
    renderOfferBar();
    showToastNotification(
      visibilityState.isVisible ? 'تم إظهار شريط العروض' : 'تم إخفاء شريط العروض'
    );
  } catch (error) {
    showToastNotification(extractApiErrorMessage(error, 'تعذّر تحديث حالة شريط العروض.'));
  }
}

export function bindAdminDashboardEvents(): void {
  document.getElementById('adminLoginForm')?.addEventListener('submit', (event) => {
    void handleAdminLoginSubmit(event);
  });
  document.getElementById('adminLogoutBtn')?.addEventListener('click', () => {
    void handleAdminLogoutClick();
  });
  document.getElementById('productForm')?.addEventListener('submit', (event) => {
    void handleProductFormSubmit(event);
  });
  document.getElementById('offerForm')?.addEventListener('submit', (event) => {
    void handleOfferFormSubmit(event);
  });
  document.getElementById('toggleOfferBtn')?.addEventListener('click', () => {
    void handleToggleOfferVisibility();
  });
  document.getElementById('generateExportBtn')?.addEventListener('click', () => {
    void generateCatalogExport();
  });

  document.querySelectorAll<HTMLButtonElement>('.tab').forEach((tabButton) => {
    tabButton.addEventListener('click', () => {
      const selectedTab = tabButton.dataset.tab as AdminTabName | undefined;
      if (selectedTab) {
        switchAdminTab(selectedTab);
      }
    });
  });

  document.getElementById('adminBookList')?.addEventListener('click', (event) => {
    const targetButton = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-action]');
    if (!targetButton) {
      return;
    }

    const actionName = targetButton.dataset.action;
    const itemId = targetButton.dataset.itemId;
    if (!itemId) {
      return;
    }

    if (actionName === 'edit-book') {
      populateBookFormForEditing(itemId);
    } else if (actionName === 'delete-book') {
      void handleDeleteBookAction(itemId);
    }
  });

  document.getElementById('offerAdminList')?.addEventListener('click', (event) => {
    const targetButton = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-action="delete-offer"]');
    const offerId = targetButton?.dataset.itemId;
    if (offerId) {
      void handleDeleteOfferAction(offerId);
    }
  });
}
