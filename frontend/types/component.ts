import type { Book, BookFilterValue } from './book';
import type { CartItem } from './cart';
import type { Offer } from './offer';

export type AdminTabName = 'products' | 'offers' | 'export';

export type ButtonVariant = 'primary' | 'outline' | 'light' | 'small';

export interface BrandLogoProps {
  id?: string;
  href?: string;
  isInvertedColor?: boolean;
}

export interface ActionButtonProps {
  id?: string;
  label: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: ButtonVariant;
  isDisabled?: boolean;
  isFullWidth?: boolean;
  dataAttributes?: Record<string, string>;
}

export interface IconButtonProps {
  id?: string;
  symbol: string;
  title: string;
  ariaLabel?: string;
  dataAttributes?: Record<string, string>;
}

export interface ListRowActionProps {
  label: string;
  title?: string;
  actionName: string;
  itemId: string;
  isDanger?: boolean;
}

export interface ListRowProps {
  primaryText: string;
  secondaryText?: string;
  valueText?: string;
  actions: ListRowActionProps[];
}

export interface ModalPanelProps {
  modalId: string;
  title: string;
  bodyHtml: string;
  closeButtonTitle?: string;
}

export interface FormFieldOption {
  value: string;
  label: string;
}

export type FormFieldElementType = 'input' | 'textarea' | 'select';

export interface FormFieldProps {
  name: string;
  label: string;
  elementType?: FormFieldElementType;
  inputType?: string;
  placeholder?: string;
  isRequired?: boolean;
  isFullWidth?: boolean;
  accept?: string;
  min?: string;
  step?: string;
  options?: FormFieldOption[];
}

export interface StorefrontState {
  books: Book[];
  offers: Offer[];
  activeOffers: Offer[];
  cartItems: CartItem[];
  activeFilter: BookFilterValue;
  searchQuery: string;
  isOfferBarVisible: boolean;
  isAdminAuthenticated: boolean;
  logoClickCount: number;
  editingBookId: string | null;
}

export interface SiteConfig {
  apiBaseUrl: string;
  clientName: string;
  whatsAppNumber: string;
  defaultOfferMessage: string;
  adminUnlockClickThreshold: number;
  toastDurationMs: number;
  apiTimeoutMs: number;
}
