import { useState, useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import './Dashboard.scss'
import Sidebar from '../../components/layout/Sidebar'
import PageContainer from '../../components/layout/PageContainer'
import Icon from '../../components/common/Icon'
import Toast from '../../components/common/Toast'
import NotificationPanel from '../../components/common/NotificationPanel'
import ChatWidget from '../../components/chat/ChatWidget'
import { ICONS } from '../../assets/icons/icons'
import { useAuth } from '../../contexts/AuthContext'
import BookingProvider, { useBooking } from '../../contexts/BookingContext'
import NotificationProvider, { useNotifications } from '../../contexts/NotificationContext'
import SettingsProvider from '../../contexts/SettingsContext'

function LiveClock() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const dateStr = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  const timeStr = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })

  return (
    <div className="live-clock">
      <Icon name={ICONS.SCHEDULE} size="sm" color="secondary" />
      <span className="live-clock__date">{dateStr}</span>
      <span className="live-clock__time">{timeStr}</span>
    </div>
  )
}

const NAV_CONFIG = {
  employee: [
    { label: 'Home', path: '/home', icon: ICONS.HOME },
    { label: 'Bookings', path: '/bookings', icon: ICONS.BOARDING_PASS },
    { label: 'Settings', path: '/settings', icon: ICONS.SETTINGS },
  ],
  driver: [
    { label: 'Home', path: '/driver', icon: ICONS.HOME },
    { label: 'My Trips', path: '/driver/trips', icon: ICONS.ROUTE },
    { label: 'Settings', path: '/driver/settings', icon: ICONS.SETTINGS },
  ],
}

function DashboardContent() {
  const { user, logout } = useAuth()
  const booking = useBooking()
  const { toast: notifToast, clearToast: clearNotifToast } = useNotifications()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const role = user?.role || 'employee'
  const navItems = (NAV_CONFIG[role] || NAV_CONFIG.employee).map((item) => ({
    ...item,
    icon: <Icon name={item.icon} size="sm" />,
    active: item.path === '/driver'
      ? location.pathname === '/driver'
      : location.pathname.startsWith(item.path),
  }))

  return (
    <div className="dashboard__layout" data-theme={role === 'driver' ? 'driver' : undefined}>
      <Sidebar
        navItems={navItems}
        collapsed={sidebarCollapsed}
        onCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onNavigate={(path) => navigate(path)}
        user={user}
        onLogout={logout}
      />
      <PageContainer>
        <div className="dashboard__topbar">
          <LiveClock />
          <NotificationPanel />
        </div>
        <Outlet />
      </PageContainer>
      {role === 'employee' && <ChatWidget />}
      {booking?.toast && (
        <Toast message={booking.toast.message} variant={booking.toast.variant} onClose={booking.clearToast} />
      )}
      {notifToast && (
        <Toast message={notifToast.message} variant={notifToast.variant} onClose={clearNotifToast} />
      )}
    </div>
  )
}

function Dashboard() {
  const { user } = useAuth()
  const role = user?.role || 'employee'

  const content = role === 'employee' ? (
    <SettingsProvider>
      <BookingProvider>
        <DashboardContent />
      </BookingProvider>
    </SettingsProvider>
  ) : (
    <DashboardContent />
  )

  return (
    <NotificationProvider>
      {content}
    </NotificationProvider>
  )
}

export default Dashboard
