// API Base URLs for microservices
export const API_URLS = {
  USER_SERVICE: 'http://localhost:8080',
  VENUE_SERVICE: 'http://localhost:8081',
  BOOKING_SERVICE: 'http://localhost:8082',
  PAYMENT_SERVICE: 'http://localhost:8083',
  SEARCH_SERVICE: 'http://localhost:8084',
} as const;

// API Endpoints
export const ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    REGISTER: '/api/v1/auth/register',
    LOGIN: '/api/v1/auth/login',
    REFRESH: '/api/v1/auth/refresh',
    LOGOUT: '/api/v1/auth/logout',
  },
  // User endpoints
  USERS: {
    ME: '/api/v1/users/me',
    BY_ID: (id: number) => `/api/v1/users/${id}`,
    UPDATE: (id: number) => `/api/v1/users/${id}`,
    DELETE: (id: number) => `/api/v1/users/${id}`,
    ALL: '/api/v1/users',
    SEARCH: '/api/v1/users/search',
    ADD_ROLE: (id: number, role: string) => `/api/v1/users/${id}/roles/${role}`,
    REMOVE_ROLE: (id: number, role: string) => `/api/v1/users/${id}/roles/${role}`,
  },
  // Partnership endpoints
  PARTNERSHIPS: {
    SUBMIT: '/api/v1/partnerships/requests',
    LIST: '/api/v1/partnerships/requests',
    BY_ID: (id: number) => `/api/v1/partnerships/requests/${id}`,
    APPROVE: (id: number) => `/api/v1/partnerships/requests/${id}/approve`,
    REJECT: (id: number) => `/api/v1/partnerships/requests/${id}/reject`,
  },
  // Admin endpoints
  ADMIN: {
    STATISTICS: '/api/v1/admin/statistics',
  },
  // Venue endpoints
  VENUES: {
    LIST: '/api/v1/venues',
    DETAILS: (id: number) => `/api/v1/venues/${id}`,
    CREATE: '/api/v1/venues',
    UPDATE: (id: number) => `/api/v1/venues/${id}`,
    DELETE: (id: number) => `/api/v1/venues/${id}`,
  },
  // Booking endpoints
  BOOKINGS: {
    CHECK_AVAILABILITY: '/api/v1/bookings/check-availability',
    CREATE: '/api/v1/bookings',
    LIST: '/api/v1/bookings',
    DETAILS: (id: number) => `/api/v1/bookings/${id}`,
    CANCEL: (id: number) => `/api/v1/bookings/${id}/cancel`,
  },
  // Payment endpoints
  PAYMENTS: {
    PROCESS: '/api/v1/payments',
    STATUS: (id: number) => `/api/v1/payments/${id}`,
  },
  // Search endpoints
  SEARCH: {
    VENUES: '/api/v1/search/venues',
  },
} as const;

// Local storage keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER: 'user',
} as const;

// Query keys for React Query
export const QUERY_KEYS = {
  USER: 'user',
  VENUES: 'venues',
  VENUE_DETAILS: 'venue-details',
  BOOKINGS: 'bookings',
  BOOKING_DETAILS: 'booking-details',
  PAYMENTS: 'payments',
  SEARCH: 'search',
} as const;

