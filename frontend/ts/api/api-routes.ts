export const API_ROUTES = {
  health: '/health',
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
    status: '/auth/status'
  },
  books: {
    list: '/books',
    create: '/books',
    byId: (bookId: string): string => `/books/${encodeURIComponent(bookId)}`
  },
  offers: {
    list: '/offers',
    active: '/offers/active',
    create: '/offers',
    byId: (offerId: string): string => `/offers/${encodeURIComponent(offerId)}`,
    visibility: '/offers/visibility'
  },
  bookRequests: {
    list: '/book-requests',
    create: '/book-requests'
  },
  orders: {
    list: '/orders',
    create: '/orders',
    byId: (orderId: string): string => `/orders/${encodeURIComponent(orderId)}`
  },
  exports: {
    catalog: '/exports/catalog'
  }
} as const;
