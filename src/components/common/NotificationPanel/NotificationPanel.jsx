import { useState, useRef, useEffect } from 'react'
import Icon from '../Icon'
import { ICONS } from '../../../assets/icons/icons'
import { useNotifications } from '../../../contexts/NotificationContext'
import './NotificationPanel.scss'

function NotificationPanel() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications()
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    if (open) document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  function handleToggle() {
    setOpen((prev) => !prev)
  }

  function handleNotificationClick(notification) {
    if (!notification.read) markAsRead(notification.id)
  }

  function formatTime(dateStr) {
    const date = new Date(dateStr)
    const now = new Date()
    const diffMs = now - date
    const diffMin = Math.floor(diffMs / 60000)
    if (diffMin < 1) return 'Just now'
    if (diffMin < 60) return `${diffMin}m ago`
    const diffHr = Math.floor(diffMin / 60)
    if (diffHr < 24) return `${diffHr}h ago`
    return date.toLocaleDateString()
  }

  const iconMap = {
    boarding_confirmed: ICONS.CHECK_CIRCLE,
    trip_assigned: ICONS.ROUTE,
    trip_completed: ICONS.DIRECTIONS_BUS,
  }

  const colorMap = {
    boarding_confirmed: 'success',
    trip_assigned: 'primary',
    trip_completed: 'success',
  }

  return (
    <div className="notification-panel" ref={panelRef}>
      <button
        className="notification-panel__trigger"
        onClick={handleToggle}
        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
        aria-expanded={open}
      >
        <Icon name={ICONS.NOTIFICATIONS} variant={unreadCount > 0 ? 'filled' : 'outlined'} size="md" />
        {unreadCount > 0 && (
          <span className="notification-panel__badge" aria-hidden="true">{unreadCount}</span>
        )}
      </button>

      {open && (
        <div className="notification-panel__dropdown" role="region" aria-label="Notifications">
          <div className="notification-panel__header">
            <h3 className="notification-panel__title">Notifications</h3>
            {unreadCount > 0 && (
              <button className="notification-panel__mark-all" onClick={markAllAsRead}>
                Mark all read
              </button>
            )}
          </div>

          <ul className="notification-panel__list" role="list">
            {notifications.length === 0 && (
              <li className="notification-panel__empty">No notifications yet</li>
            )}
            {notifications.map((n) => (
              <li
                key={n.id}
                className={`notification-panel__item${!n.read ? ' notification-panel__item--unread' : ''}`}
                onClick={() => handleNotificationClick(n)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleNotificationClick(n)}
              >
                <div className="notification-panel__item-icon">
                  <Icon name={iconMap[n.type] || ICONS.NOTIFICATIONS} color={colorMap[n.type] || 'secondary'} size="sm" />
                </div>
                <div className="notification-panel__item-content">
                  <span className="notification-panel__item-title">{n.title}</span>
                  <span className="notification-panel__item-message">{n.message}</span>
                  <span className="notification-panel__item-time">{formatTime(n.createdAt)}</span>
                </div>
                {!n.read && <span className="notification-panel__item-dot" aria-hidden="true" />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default NotificationPanel
