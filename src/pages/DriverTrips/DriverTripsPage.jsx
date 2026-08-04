import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../../components/common/Icon'
import Badge from '../../components/common/Badge'
import Loader from '../../components/common/Loader'
import { ICONS } from '../../assets/icons/icons'
import { useAuth } from '../../contexts/AuthContext'
import { driverService } from '../../services/driverService'
import { bookingService } from '../../services/bookingService'

const TABS = [
  { key: 'upcoming', label: 'Upcoming Trips' },
  { key: 'past', label: 'Past Trips' },
]

function DriverTripsPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [trips, setTrips] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('upcoming')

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

  const todayFormatted = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  const { upcomingTrips, pastTrips } = useMemo(() => {
    const now = new Date()
    const nowMinutes = now.getHours() * 60 + now.getMinutes()
    const upcoming = []
    const past = []
    trips.forEach((t) => {
      const [h, m] = t.departureTime.split(':').map(Number)
      if (h * 60 + m > nowMinutes) {
        upcoming.push(t)
      } else {
        past.push(t)
      }
    })
    upcoming.sort((a, b) => a.departureTime.localeCompare(b.departureTime))
    past.sort((a, b) => b.departureTime.localeCompare(a.departureTime))
    return { upcomingTrips: upcoming, pastTrips: past }
  }, [trips])

  function getPassengerCount(shuttleId) {
    return todayBookings.filter((b) => b.shuttleId === shuttleId && b.status === 'confirmed').length
  }

  function getOnboardedCount(shuttleId) {
    return todayBookings.filter((b) => b.shuttleId === shuttleId && b.status === 'onboarded').length
  }

  function isTripCompleted(shuttleId) {
    const tripBookings = todayBookings.filter(
      (b) => b.shuttleId === shuttleId && (b.status === 'onboarded' || b.status === 'completed')
    )
    return tripBookings.length > 0 && tripBookings.every((b) => b.status === 'completed')
  }

  if (loading) return <Loader label="Loading trips..." />

  const currentList = activeTab === 'upcoming' ? upcomingTrips : pastTrips

  return (
    <div className="driver-trips">
      <h1 className="driver-trips__title">My Trips</h1>

      {/* Tabs */}
      <div className="bookings-page__tabs" role="tablist" aria-label="Trip tabs">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            className={`bookings-page__tab${activeTab === tab.key ? ' bookings-page__tab--active' : ''}`}
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Trip List */}
      <section className="driver-trips__section" role="tabpanel" aria-label={activeTab === 'upcoming' ? 'Upcoming trips' : 'Past trips'}>
        {currentList.length === 0 ? (
          <p className="driver-trips__empty">
            {activeTab === 'upcoming' ? 'No upcoming trips.' : 'No past trips for today.'}
          </p>
        ) : (
          <ul className="driver-trips__list" role="list">
            {currentList.map((trip) => (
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
                  <span>{todayFormatted} • {trip.departureTime}</span>
                </div>
                <div className="trip-card__seats">
                  <Icon name={ICONS.EVENT_SEAT} size="sm" />
                  <span>{trip.capacity} seats</span>
                </div>
                <div className="trip-card__passengers">
                  <Icon name={ICONS.GROUP} size="sm" />
                  <span>{getPassengerCount(trip.shuttleId)} booked</span>
                </div>
                <Badge
                  label={`${getOnboardedCount(trip.shuttleId)} onboarded`}
                  variant="info"
                  size="sm"
                />
                {isTripCompleted(trip.shuttleId) && (
                  <Badge label="Completed" variant="success" size="sm" />
                )}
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

export default DriverTripsPage
