import { showToastNotification } from '@components/toast-notification';
import { extractApiErrorMessage } from '@app/api/api-client';
import { getAdminAuthStatus, loginAdmin, logoutAdmin } from '@app/api/auth-api';
import { storefrontState } from '@app/state/storefront-state';

export async function checkAdminAuthentication(): Promise<boolean> {
  try {
    const authStatus = await getAdminAuthStatus();
    storefrontState.isAdminAuthenticated = authStatus.isAuthenticated;
    return authStatus.isAuthenticated;
  } catch {
    storefrontState.isAdminAuthenticated = false;
    return false;
  }
}

export async function authenticateAdminWithPassword(password: string): Promise<boolean> {
  try {
    const authStatus = await loginAdmin({ password });
    storefrontState.isAdminAuthenticated = authStatus.isAuthenticated;
    showToastNotification('تم تسجيل الدخول إلى لوحة الإدارة');
    return authStatus.isAuthenticated;
  } catch (error) {
    const errorMessage = extractApiErrorMessage(error, 'كلمة السر غير صحيحة');
    showToastNotification(errorMessage);
    return false;
  }
}

export async function signOutAdminSession(): Promise<void> {
  try {
    await logoutAdmin();
  } catch (error) {
    console.error(extractApiErrorMessage(error, 'Failed to log out cleanly.'));
  } finally {
    storefrontState.isAdminAuthenticated = false;
    showToastNotification('تم تسجيل الخروج من الإدارة');
  }
}
