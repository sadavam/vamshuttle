import apiClient from '../api/axios'
import { API_ENDPOINTS } from '../api/api-endpoints'

export const driverService = {
  getTrips: (driverId) => apiClient.get(API_ENDPOINTS.DRIVER_TRIPS_BY_DRIVER(driverId)),
}
