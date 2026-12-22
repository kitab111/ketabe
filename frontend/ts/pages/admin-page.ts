import {
  bindAdminDashboardEvents,
  refreshAdminData,
  toggleAdminAuthView
} from '@app/controllers/admin-controller';
import { checkAdminAuthentication } from '@app/controllers/auth-controller';
import { updateCartBadgeCount } from '@app/controllers/cart-controller';
import { buildAdminInnerMarkup } from '@app/templates/panel-templates';
import { mountSharedBrandLogos } from '@app/templates/shared-layout';

export function initializeAdminPage(): void {
  mountSharedBrandLogos();

  const adminPageMount = document.getElementById('adminPageMount');
  if (adminPageMount) {
    adminPageMount.innerHTML = buildAdminInnerMarkup();
  }

  bindAdminDashboardEvents();
  updateCartBadgeCount();

  void checkAdminAuthentication().then(async (isAuthenticated) => {
    toggleAdminAuthView(isAuthenticated);
    if (isAuthenticated) {
      await refreshAdminData();
    }
  });
}
