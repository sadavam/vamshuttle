import apiClient from '../api/axios'
import { API_ENDPOINTS } from '../api/api-endpoints'
import { AUTH_CONFIG } from '../config/auth'

export const authService = {
  login: async (email, password) => {
    if (password !== AUTH_CONFIG.DEFAULT_PASSWORD) {
      throw new Error('Invalid password')
    }

    const response = await apiClient.get(API_ENDPOINTS.USERS, {
      params: { email, role: 'employee' },
    })

    const users = response.data
    if (!users || users.length === 0) {
      throw new Error('User not found')
    }

    return users[0]
  },

  logout: () => {
    localStorage.removeItem('auth_user')
  },

  getStoredUser: () => {
    const stored = localStorage.getItem('auth_user')
    return stored ? JSON.parse(stored) : null
  },

  storeUser: (user) => {
    localStorage.setItem('auth_user', JSON.stringify(user))
  },
}
