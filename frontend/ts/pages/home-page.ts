import type { BookFilterValue } from '@types-app/book';
import {
  bindAdminDashboardEvents,
  handleBrandLogoClick,
  openAdminModal,
  revealAdminFloatingButton
} from '@app/controllers/admin-controller';
import {
  applyBookFilter,
  handleSearchQueryChange,
  loadBooksFromApi,
  navigateToBookFilter
} from '@app/controllers/book-catalog-controller';
import { handleBookRequestSubmit } from '@app/controllers/book-request-controller';
import {
  addBookToCart,
  checkoutCartItems,
  openCartModal,
  removeCartItemAtIndex,
  updateCartBadgeCount
} from '@app/controllers/cart-controller';
import { closeModalById } from '@app/controllers/modal-controller';
import { refreshOfferBarFromApi, renderOfferBar } from '@app/controllers/offer-bar-controller';
import {
  buildBookRequestFormFieldsMarkup,
  renderAdminModalMarkup,
  renderCartModalMarkup
} from '@app/templates/panel-templates';
import { mountSharedBrandLogos } from '@app/templates/shared-layout';

function mountHomeDynamicSections(): void {
  mountSharedBrandLogos();

  const requestFormElement = document.getElementById('requestForm');
  if (requestFormElement) {
    requestFormElement.innerHTML = buildBookRequestFormFieldsMarkup();
  }

  const modalsContainer = document.getElementById('modalsContainer');
  if (modalsContainer) {
    modalsContainer.innerHTML = `${renderAdminModalMarkup()}${renderCartModalMarkup()}`;
  }
}

function bindCatalogEvents(): void {
  document.getElementById('search')?.addEventListener('input', (event) => {
    const searchInput = event.currentTarget as HTMLInputElement;
    handleSearchQueryChange(searchInput.value);
  });

  document.querySelectorAll<HTMLButtonElement>('.filter').forEach((filterButton) => {
    filterButton.addEventListener('click', () => {
      const selectedFilter = filterButton.dataset.filter as BookFilterValue | undefined;
      if (selectedFilter) {
        applyBookFilter(selectedFilter);
      }
    });
  });

  document.querySelectorAll<HTMLAnchorElement>('[data-nav-filter]').forEach((navLink) => {
    navLink.addEventListener('click', () => {
      const selectedFilter = navLink.dataset.navFilter as BookFilterValue | undefined;
      if (selectedFilter) {
        navigateToBookFilter(selectedFilter);
      }
    });
  });

  document.getElementById('bookGrid')?.addEventListener('click', (event) => {
    const addButton = (event.target as HTMLElement).closest<HTMLButtonElement>(
      'button[data-action="add-to-cart"]'
    );
    const bookId = addButton?.dataset.bookId;
    if (bookId) {
      addBookToCart(bookId);
    }
  });
}

function bindHeaderAndCartEvents(): void {
  document.getElementById('brandLogo')?.addEventListener('click', (event) => {
    event.preventDefault();
    handleBrandLogoClick();
  });

  document.getElementById('headerSearchBtn')?.addEventListener('click', () => {
    document.getElementById('search')?.focus();
    document.getElementById('books')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('openCartBtn')?.addEventListener('click', openCartModal);
  document.getElementById('adminBtn')?.addEventListener('click', () => {
    void openAdminModal();
  });
  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    void checkoutCartItems();
  });

  document.getElementById('cartItems')?.addEventListener('click', (event) => {
    const removeButton = (event.target as HTMLElement).closest<HTMLButtonElement>(
      'button[data-action="remove-cart-item"]'
    );
    const rawItemIndex = removeButton?.dataset.itemId;
    if (rawItemIndex !== undefined) {
      removeCartItemAtIndex(Number.parseInt(rawItemIndex, 10));
    }
  });
}

function bindModalCloseButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-action="close-modal"]').forEach((closeButton) => {
    closeButton.addEventListener('click', () => {
      const modalId = closeButton.dataset.modalId;
      if (modalId) {
        closeModalById(modalId);
      }
    });
  });
}

export function initializeHomePage(): void {
  mountHomeDynamicSections();
  bindCatalogEvents();
  bindHeaderAndCartEvents();
  bindModalCloseButtons();
  bindAdminDashboardEvents();

  document.getElementById('requestForm')?.addEventListener('submit', (event) => {
    void handleBookRequestSubmit(event);
  });

  if (window.location.hash === '#admin') {
    revealAdminFloatingButton();
  }

  updateCartBadgeCount();
  renderOfferBar();
  void loadBooksFromApi();
  void refreshOfferBarFromApi();
}
