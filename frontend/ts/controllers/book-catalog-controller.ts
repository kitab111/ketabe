import { BookCard } from '@components/book-card';
import { showToastNotification } from '@components/toast-notification';
import type { Book, BookFilterValue } from '@types-app/book';
import { extractApiErrorMessage } from '@app/api/api-client';
import { getBooks } from '@app/api/book-api';
import { escapeHtmlText } from '@app/dom/html-escaping';
import { storefrontState } from '@app/state/storefront-state';

export function filterBooksInMemory(
  books: Book[],
  activeFilter: BookFilterValue,
  searchQuery: string
): Book[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return books.filter((book) => {
    const matchesType = activeFilter === 'all' || book.type === activeFilter;
    const matchesQuery =
      normalizedQuery === '' ||
      `${book.title} ${book.author}`.toLowerCase().includes(normalizedQuery);
    return matchesType && matchesQuery;
  });
}

export function renderBookCatalog(): void {
  const bookGridElement = document.getElementById('bookGrid');
  if (!bookGridElement) {
    return;
  }

  const filteredBooks = filterBooksInMemory(
    storefrontState.books,
    storefrontState.activeFilter,
    storefrontState.searchQuery
  );

  if (filteredBooks.length === 0) {
    bookGridElement.innerHTML = '<div class="empty">لا توجد نتائج مطابقة.</div>';
    return;
  }

  bookGridElement.innerHTML = filteredBooks.map((book) => BookCard(book)).join('');
}

export async function loadBooksFromApi(): Promise<void> {
  const bookGridElement = document.getElementById('bookGrid');

  try {
    storefrontState.books = await getBooks();
    renderBookCatalog();
  } catch (error) {
    const errorMessage = extractApiErrorMessage(error, 'تعذّر تحميل الكتب من الخادم.');
    if (bookGridElement) {
      bookGridElement.innerHTML = `<div class="empty">${escapeHtmlText(errorMessage)}</div>`;
    }
    showToastNotification(errorMessage);
  }
}

export function updateActiveFilterButtons(selectedFilter: BookFilterValue): void {
  document.querySelectorAll<HTMLButtonElement>('.filter').forEach((filterButton) => {
    const isSelected = filterButton.dataset.filter === selectedFilter;
    filterButton.classList.toggle('active', isSelected);
  });
}

export function applyBookFilter(selectedFilter: BookFilterValue): void {
  storefrontState.activeFilter = selectedFilter;
  updateActiveFilterButtons(selectedFilter);
  renderBookCatalog();
}

export function navigateToBookFilter(selectedFilter: BookFilterValue): void {
  applyBookFilter(selectedFilter);
  document.getElementById('books')?.scrollIntoView({ behavior: 'smooth' });
}

export function handleSearchQueryChange(searchQuery: string): void {
  storefrontState.searchQuery = searchQuery;
  renderBookCatalog();
}
