import type { SiteConfig } from '@types-app/component';

const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;
const rawClientName = import.meta.env.VITE_CLIENT_NAME as string | undefined;
const rawWhatsAppNumber = import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined;

export const siteConfig: SiteConfig = {
  apiBaseUrl: rawApiBaseUrl?.trim() || 'http://localhost:4000/api',
  clientName: rawClientName?.trim() || 'ketabi-web',
  whatsAppNumber: rawWhatsAppNumber?.trim() || '96181889264',
  defaultOfferMessage: 'مرحباً بك في كتابي — حكاية جديدة تنتظرك بين الصفحات',
  adminUnlockClickThreshold: 5,
  toastDurationMs: 2200,
  apiTimeoutMs: 10000
};
