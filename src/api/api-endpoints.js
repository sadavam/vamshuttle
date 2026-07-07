export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',

  // Shuttles
  SHUTTLES: '/shuttles',
  SHUTTLE_BY_ID: (id) => `/shuttles/${id}`,

  // Bookings
  BOOKINGS: '/bookings',
  BOOKING_BY_ID: (id) => `/bookings/${id}`,
  BOOKING_ONBOARD: (id) => `/bookings/${id}/onboard`,
  BOOKING_CANCEL: (id) => `/bookings/${id}/cancel`,

  // Users
  USERS: '/users',
  USER_BY_ID: (id) => `/users/${id}`,

  // Branches
  BRANCHES: '/branches',
  BRANCH_BY_ID: (id) => `/branches/${id}`,
}
