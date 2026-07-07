import apiClient from '../api/axios'
import { API_ENDPOINTS } from '../api/api-endpoints'

export const bookingService = {
  getAll: () => apiClient.get(API_ENDPOINTS.BOOKINGS),
  getById: (id) => apiClient.get(API_ENDPOINTS.BOOKING_BY_ID(id)),
  create: (data) => apiClient.post(API_ENDPOINTS.BOOKINGS, data),
  cancel: (id) => apiClient.patch(API_ENDPOINTS.BOOKING_CANCEL(id)),
  onboard: (id) => apiClient.patch(API_ENDPOINTS.BOOKING_ONBOARD(id)),
}
