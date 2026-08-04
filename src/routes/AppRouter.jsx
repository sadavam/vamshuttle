import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import HomePage from '../pages/Home'
import BookingsPage from '../pages/Bookings'
import SettingsPage from '../pages/Settings'
import DriverHomePage from '../pages/DriverHome'
import DriverTripsPage from '../pages/DriverTrips'
import TripDetailPage from '../pages/TripDetail'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children || <Outlet />
}

function GuestRoute({ children }) {
  const { isAuthenticated, user } = useAuth()
  if (isAuthenticated) {
    return user?.role === 'driver' ? <Navigate to="/driver" replace /> : <Navigate to="/home" replace />
  }
  return children
}

function RoleRedirect() {
  const { user } = useAuth()
  if (user?.role === 'driver') return <Navigate to="/driver" replace />
  return <Navigate to="/home" replace />
}

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/" element={<ProtectedRoute><RoleRedirect /></ProtectedRoute>} />

        {/* All dashboard routes share a single Dashboard instance */}
        <Route element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
          {/* Employee routes */}
          <Route path="/home" element={<HomePage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/settings" element={<SettingsPage />} />

          {/* Driver routes */}
          <Route path="/driver" element={<DriverHomePage />} />
          <Route path="/driver/trips" element={<DriverTripsPage />} />
          <Route path="/driver/trips/:tripId" element={<TripDetailPage />} />
          <Route path="/driver/settings" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
