import { initializeAdminPage } from './pages/admin-page';
import { initializeCartPage } from './pages/cart-page';
import { initializeHomePage } from './pages/home-page';

function bootstrapApplication(): void {
  const currentPageName = document.body.dataset.page ?? 'home';

  if (currentPageName === 'cart') {
    initializeCartPage();
    return;
  }

  if (currentPageName === 'admin') {
    initializeAdminPage();
    return;
  }

  initializeHomePage();
}

document.addEventListener('DOMContentLoaded', bootstrapApplication);
