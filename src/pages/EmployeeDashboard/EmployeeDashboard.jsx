import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import './EmployeeDashboard.scss'
import Sidebar from '../../components/layout/Sidebar'
import PageContainer from '../../components/layout/PageContainer'
import Icon from '../../components/common/Icon'
import { ICONS } from '../../assets/icons/icons'
import { useAuth } from '../../contexts/AuthContext'

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: ICONS.HOME },
  { label: 'Bookings', path: '/bookings', icon: ICONS.BOARDING_PASS },
  { label: 'Settings', path: '/settings', icon: ICONS.SETTINGS },
]

function EmployeeDashboard() {
  const { user, logout } = useAuth()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = NAV_ITEMS.map((item) => ({
    ...item,
    icon: <Icon name={item.icon} size="sm" />,
    active: location.pathname === item.path,
  }))

  return (
    <div className="employee-dashboard__layout">
      <Sidebar
        navItems={navItems}
        collapsed={sidebarCollapsed}
        onCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onNavigate={(path) => navigate(path)}
        user={user}
        onLogout={logout}
      />
      <PageContainer>
        <Outlet />
      </PageContainer>
    </div>
  )
}

export default EmployeeDashboard
