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

  // Driver Trips
  DRIVER_TRIPS: '/driverTrips',
  DRIVER_TRIPS_BY_DRIVER: (driverId) => `/driverTrips?driverId=${driverId}`,

  // Notifications
  NOTIFICATIONS: '/notifications',
  NOTIFICATIONS_BY_USER: (userId) => `/notifications?userId=${userId}&_sort=createdAt&_order=desc`,
  NOTIFICATION_BY_ID: (id) => `/notifications/${id}`,
}
