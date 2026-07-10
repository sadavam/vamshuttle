import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import apiClient from '../api/axios'
import { useAuth } from './AuthContext'

const NotificationContext = createContext(null)

const POLL_INTERVAL = 5000

function NotificationProvider({ children }) {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])
  const intervalRef = useRef(null)

  const fetchNotifications = useCallback(async () => {
    if (!user) return
    try {
      const res = await apiClient.get(`/notifications?userId=${user.id}&_sort=createdAt&_order=desc`)
      setNotifications(res.data)
    } catch {
      // silent
    }
  }, [user])

  useEffect(() => {
    fetchNotifications()
    intervalRef.current = setInterval(fetchNotifications, POLL_INTERVAL)
    return () => clearInterval(intervalRef.current)
  }, [fetchNotifications])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = useCallback(async (id) => {
    try {
      await apiClient.patch(`/notifications/${id}`, { read: true })
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      )
    } catch {
      // silent
    }
  }, [])

  const markAllAsRead = useCallback(async () => {
    const unread = notifications.filter((n) => !n.read)
    try {
      await Promise.all(
        unread.map((n) => apiClient.patch(`/notifications/${n.id}`, { read: true }))
      )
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
      // If it's for the current user, add to local state immediately
      if (notification.userId === user?.id) {
        setNotifications((prev) => [res.data, ...prev])
      }
      return res.data
    } catch {
      return null
    }
  }, [user])

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAsRead, markAllAsRead, addNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  return useContext(NotificationContext)
}

export default NotificationProvider
