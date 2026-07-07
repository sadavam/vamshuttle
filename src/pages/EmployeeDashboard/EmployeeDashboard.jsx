import { useState } from 'react'
import './EmployeeDashboard.scss'
import PageContainer from '../../components/layout/PageContainer'
import Sidebar from '../../components/layout/Sidebar'
import Icon from '../../components/common/Icon'
import { ICONS } from '../../assets/icons/icons'
import { useAuth } from '../../contexts/AuthContext'
import HomePage from './HomePage'
import BookingsPage from './BookingsPage'
import SettingsPage from './SettingsPage'

const PAGES = { HOME: 'home', BOOKINGS: 'bookings', SETTINGS: 'settings' }

function EmployeeDashboard() {
  const { user, logout } = useAuth()
  const [activePage, setActivePage] = useState(PAGES.HOME)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const navItems = [
    { label: 'Home', path: PAGES.HOME, icon: <Icon name={ICONS.HOME} size="sm" />, active: activePage === PAGES.HOME },
    { label: 'Bookings', path: PAGES.BOOKINGS, icon: <Icon name={ICONS.BOARDING_PASS} size="sm" />, active: activePage === PAGES.BOOKINGS },
    { label: 'Settings', path: PAGES.SETTINGS, icon: <Icon name={ICONS.SETTINGS} size="sm" />, active: activePage === PAGES.SETTINGS },
  ]

  return (
    <div className="employee-dashboard__layout">
      <Sidebar
        navItems={navItems}
        collapsed={sidebarCollapsed}
        onCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onNavigate={setActivePage}
        user={user}
        onLogout={logout}
      />
      <PageContainer>
        {activePage === PAGES.HOME && <HomePage />}
        {activePage === PAGES.BOOKINGS && <BookingsPage />}
        {activePage === PAGES.SETTINGS && <SettingsPage />}
      </PageContainer>
    </div>
  )
}

export default EmployeeDashboard
