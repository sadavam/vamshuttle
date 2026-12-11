import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { BRANCHES } from '../constants/branches'
import apiClient from '../api/axios'
import { API_ENDPOINTS } from '../api/api-endpoints'

const SettingsContext = createContext(null)

function SettingsProvider({ children }) {
  const { user } = useAuth()

  const [defaultBranch, setDefaultBranchState] = useState(() => {
    // Initialize from user's branch (stored in DB/localStorage via auth)
    return user?.branch || BRANCHES.VAM_TOWERS
  })

  // Sync when user changes (e.g. on login)
  useEffect(() => {
    if (user?.branch) {
      setDefaultBranchState(user.branch)
    }
  }, [user?.branch])

  const setDefaultBranch = useCallback(async (branch) => {
    setDefaultBranchState(branch)

    // Persist to API (update user record)
    if (user?.id) {
      try {
        await apiClient.patch(API_ENDPOINTS.USER_BY_ID(user.id), { branch })
        // Update localStorage so it persists across sessions
        const stored = localStorage.getItem('auth_user')
        if (stored) {
          const parsed = JSON.parse(stored)
          parsed.branch = branch
          localStorage.setItem('auth_user', JSON.stringify(parsed))
        }
      } catch (err) {
        console.error('Failed to update default branch:', err)
      }
    }
  }, [user?.id])

  return (
    <SettingsContext.Provider value={{ defaultBranch, setDefaultBranch }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  return useContext(SettingsContext)
}

export default SettingsProvider
