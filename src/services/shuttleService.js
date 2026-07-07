import apiClient from '../api/axios'
import { API_ENDPOINTS } from '../api/api-endpoints'

export const shuttleService = {
  getAll: () => apiClient.get(API_ENDPOINTS.SHUTTLES),
  getById: (id) => apiClient.get(API_ENDPOINTS.SHUTTLE_BY_ID(id)),
  create: (data) => apiClient.post(API_ENDPOINTS.SHUTTLES, data),
  update: (id, data) => apiClient.put(API_ENDPOINTS.SHUTTLE_BY_ID(id), data),
  delete: (id) => apiClient.delete(API_ENDPOINTS.SHUTTLE_BY_ID(id)),
}
