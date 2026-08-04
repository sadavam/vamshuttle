import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import apiClient from '../api/axios'
import { useAuth } from './AuthContext'

const NotificationContext = createContext(null)

const POLL_INTERVAL = 5000

function NotificationProvider({ children }) {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [toast, setToast] = useState(null)
  const seenIdsRef = useRef(null) // null = not yet initialized

  useEffect(() => {
    if (!user) return

    // Reset when user changes
    seenIdsRef.current = null

    async function poll() {
      try {
        const res = await apiClient.get(`/notifications?userId=${user.id}&_sort=-createdAt`)
        const fetched = res.data

        if (seenIdsRef.current === null) {
          // First fetch — just record what exists, no toast
          seenIdsRef.current = new Set(fetched.map((n) => n.id))
        } else {
          // Subsequent fetches — find any new unread notification
          const newUnread = fetched.find((n) => !n.read && !seenIdsRef.current.has(n.id))
          if (newUnread) {
            setToast({ message: newUnread.message, variant: 'success' })
          }
          seenIdsRef.current = new Set(fetched.map((n) => n.id))
        }

        setNotifications(fetched)
      } catch {
        // silent
      }
    }

    poll()
    const interval = setInterval(poll, POLL_INTERVAL)
    return () => clearInterval(interval)
  }, [user])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = useCallback(async (id) => {
    try {
      await apiClient.patch(`/notifications/${id}`, { read: true })
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
    } catch {
      // silent
    }
  }, [])

  const markAllAsRead = useCallback(async () => {
    const unread = notifications.filter((n) => !n.read)
    try {
      await Promise.all(unread.map((n) => apiClient.patch(`/notifications/${n.id}`, { read: true })))
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    } catch {
      // silent
    }
  }, [notifications])

  const addNotification = useCallback(async (notification) => {
    try {
      const res = await apiClient.post('/notifications', {
        ...notification,
        read: false,
        createdAt: new Date().toISOString(),
      })
      // Track the new ID so the next poll doesn't re-toast it
      if (seenIdsRef.current) seenIdsRef.current.add(res.data.id)
      // If it's for the current user, update local state immediately
      if (notification.userId === user?.id) {
        setNotifications((prev) => [res.data, ...prev])
        setToast({ message: res.data.message, variant: 'success' })
      }
      return res.data
    } catch {
      return null
    }
  }, [user])

  const clearToast = useCallback(() => setToast(null), [])

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAsRead, markAllAsRead, addNotification, toast, clearToast }}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  return useContext(NotificationContext)
}

export default NotificationProvider
