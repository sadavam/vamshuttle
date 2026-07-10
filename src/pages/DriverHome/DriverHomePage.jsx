import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../components/common/Card'
import Icon from '../../components/common/Icon'
import Badge from '../../components/common/Badge'
import Loader from '../../components/common/Loader'
import { ICONS } from '../../assets/icons/icons'
import { useAuth } from '../../contexts/AuthContext'
import { driverService } from '../../services/driverService'
import { bookingService } from '../../services/bookingService'

function DriverHomePage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [trips, setTrips] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      driverService.getTrips(user.id),
      bookingService.getAll(),
    ])
      .then(([tripsRes, bookingsRes]) => {
        setTrips(tripsRes.data)
        setBookings(bookingsRes.data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user.id])

  const today = new Date().toISOString().split('T')[0]
  const todayBookings = useMemo(
    () => bookings.filter((b) => b.bookedAt?.startsWith(today)),
    [bookings, today]
  )

  const metrics = useMemo(() => ({
    totalTrips: trips.length,
    morningTrips: trips.filter((t) => t.type === 'morning').length,
    eveningTrips: trips.filter((t) => t.type === 'evening').length,
  }), [trips])

  const upcomingTrips = useMemo(() => {
    const now = new Date()
    const nowMinutes = now.getHours() * 60 + now.getMinutes()
    return trips
      .filter((t) => {
        const [h, m] = t.departureTime.split(':').map(Number)
        return h * 60 + m > nowMinutes
      })
      .sort((a, b) => a.departureTime.localeCompare(b.departureTime))
      .slice(0, 3)
  }, [trips])

  function getPassengerCount(shuttleId) {
    return todayBookings.filter((b) => b.shuttleId === shuttleId && b.status === 'confirmed').length
  }

  if (loading) return <Loader label="Loading dashboard..." />

  return (
    <div className="driver-home">
      <h1 className="driver-home__title">Driver Dashboard</h1>

      <section className="driver-home__metrics" aria-label="Trip metrics">
        <Card>
          <Card.Body>
            <div className="metric-card">
              <Icon name={ICONS.ROUTE} size="lg" color="primary" />
              <div className="metric-card__content">
                <span className="metric-card__value">{metrics.totalTrips}</span>
                <span className="metric-card__label">Total Trips</span>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Body>
            <div className="metric-card">
              <Icon name={ICONS.SCHEDULE} size="lg" color="success" />
              <div className="metric-card__content">
                <span className="metric-card__value">{metrics.morningTrips}</span>
                <span className="metric-card__label">Morning Trips</span>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Body>
            <div className="metric-card">
              <Icon name={ICONS.SCHEDULE} size="lg" color="warning" />
              <div className="metric-card__content">
                <span className="metric-card__value">{metrics.eveningTrips}</span>
                <span className="metric-card__label">Evening Trips</span>
              </div>
            </div>
          </Card.Body>
        </Card>
      </section>

      <section aria-label="Upcoming trips">
        <h2 className="driver-home__subtitle">
          <Icon name={ICONS.SCHEDULE} size="md" color="primary" />
          Upcoming Trips
        </h2>

        {upcomingTrips.length === 0 && (
          <p className="driver-home__empty">No upcoming trips at this time.</p>
        )}

        {upcomingTrips.length > 0 && (
          <ul className="driver-home__list" role="list">
            {upcomingTrips.map((trip) => (
              <li
                key={trip.id}
                className="trip-card trip-card--clickable"
                onClick={() => navigate(`/driver/trips/${trip.id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && navigate(`/driver/trips/${trip.id}`)}
              >
                <Icon name={ICONS.DIRECTIONS_BUS} color="primary" />
                <div className="trip-card__route">
                  <span>{trip.origin}</span>
                  <Icon name={ICONS.ARROW_FORWARD} size="sm" />
                  <span>{trip.destination}</span>
                </div>
                <div className="trip-card__time">
                  <Icon name={ICONS.SCHEDULE} size="sm" />
                  <span>{trip.departureTime}</span>
                </div>
                <div className="trip-card__passengers">
                  <Icon name={ICONS.GROUP} size="sm" />
                  <span>{getPassengerCount(trip.shuttleId)}/{trip.capacity}</span>
                </div>
                <Badge
                  label={trip.type === 'morning' ? 'Morning' : 'Evening'}
                  variant={trip.type === 'morning' ? 'success' : 'warning'}
                  size="sm"
                />
                <Icon name={ICONS.CHEVRON_RIGHT} size="sm" color="secondary" />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default DriverHomePage
