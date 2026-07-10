import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import './Dashboard.scss'
import Sidebar from '../../components/layout/Sidebar'
import PageContainer from '../../components/layout/PageContainer'
import Icon from '../../components/common/Icon'
import Toast from '../../components/common/Toast'
import NotificationPanel from '../../components/common/NotificationPanel'
import { ICONS } from '../../assets/icons/icons'
import { useAuth } from '../../contexts/AuthContext'
import BookingProvider, { useBooking } from '../../contexts/BookingContext'
import NotificationProvider from '../../contexts/NotificationContext'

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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const role = user?.role || 'employee'
  const navItems = (NAV_CONFIG[role] || NAV_CONFIG.employee).map((item) => ({
    ...item,
    icon: <Icon name={item.icon} size="sm" />,
    active: location.pathname === item.path,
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
          <NotificationPanel />
        </div>
        <Outlet />
      </PageContainer>
      {booking?.toast && (
        <Toast message={booking.toast.message} variant={booking.toast.variant} onClose={booking.clearToast} />
      )}
    </div>
  )
}

function Dashboard() {
  const { user } = useAuth()
  const role = user?.role || 'employee'

  const content = role === 'employee' ? (
    <BookingProvider>
      <DashboardContent />
    </BookingProvider>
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
