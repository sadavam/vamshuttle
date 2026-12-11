import { useMemo, useState } from 'react'
import Card from '../../components/common/Card'
import Icon from '../../components/common/Icon'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Loader from '../../components/common/Loader'
import Tooltip from '../../components/common/Tooltip'
import Modal from '../../components/common/Modal'
import { ICONS } from '../../assets/icons/icons'
import useShuttles from '../../hooks/useShuttles'
import { getUpcomingShuttles } from '../../utils/getUpcomingShuttles'
import { isBookingEnabled } from '../../utils/isBookingEnabled'
import { useBooking } from '../../contexts/BookingContext'
import { useAuth } from '../../contexts/AuthContext'
import { useSettings } from '../../contexts/SettingsContext'

function HomePage() {
  const { shuttles, loading, error, refetch } = useShuttles()
  const { activeBooking, bookShuttle } = useBooking()
  const { user } = useAuth()
  const { defaultBranch } = useSettings()
  const [confirmShuttle, setConfirmShuttle] = useState(null)
  const [booking, setBooking] = useState(false)

  const metrics = useMemo(() => ({
    totalShuttles: shuttles.length,
    morningShuttles: shuttles.filter((s) => s.type === 'morning').length,
    eveningShuttles: shuttles.filter((s) => s.type === 'evening').length,
  }), [shuttles])

  const upcoming = useMemo(() => getUpcomingShuttles(shuttles, 3, defaultBranch), [shuttles, defaultBranch])

  async function handleConfirmBook() {
    if (!confirmShuttle) return
    setBooking(true)
    try {
      await bookShuttle(confirmShuttle, refetch)
    } finally {
      setBooking(false)
      setConfirmShuttle(null)
    }
  }

  return (
    <div className="home-page">
      <h1 className="home-page__title">Dashboard</h1>

      {/* Active Booking Card */}
      {activeBooking && (
        <section className="active-booking" aria-label="Your active booking">
          <div className="active-booking__card">
            <div className="active-booking__header">
              <Icon name={ICONS.CHECK_CIRCLE} variant="filled" color="success" size="lg" />
              <div className="active-booking__info">
                <span className="active-booking__label">Your Booking</span>
                <Badge label={activeBooking.status} variant="success" size="sm" />
              </div>
            </div>
            <div className="active-booking__details">
              <div className="active-booking__route">
                <Icon name={ICONS.DIRECTIONS_BUS} size="sm" color="primary" />
                <span>{activeBooking.shuttle?.origin}</span>
                <Icon name={ICONS.ARROW_FORWARD} size="sm" />
                <span>{activeBooking.shuttle?.destination}</span>
              </div>
              <div className="active-booking__time">
                <Icon name={ICONS.SCHEDULE} size="sm" />
                <span>{activeBooking.shuttle?.departureTime}</span>
              </div>
            </div>
            <div className="active-booking__otp">
              <span className="active-booking__otp-label">Boarding OTP</span>
              <span className="active-booking__otp-value">{activeBooking.otp}</span>
            </div>
          </div>
        </section>
      )}

      <section className="home-page__metrics" aria-label="Booking metrics">
        <Card>
          <Card.Body>
            <div className="metric-card">
              <Icon name={ICONS.DIRECTIONS_BUS} size="lg" color="primary" />
              <div className="metric-card__content">
                <span className="metric-card__value">{metrics.totalShuttles}</span>
                <span className="metric-card__label">Total Shuttles</span>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Body>
            <div className="metric-card">
              <Icon name={ICONS.SCHEDULE} size="lg" color="success" />
              <div className="metric-card__content">
                <span className="metric-card__value">{metrics.morningShuttles}</span>
                <span className="metric-card__label">Morning Shuttles</span>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Body>
            <div className="metric-card">
              <Icon name={ICONS.SCHEDULE} size="lg" color="warning" />
              <div className="metric-card__content">
                <span className="metric-card__value">{metrics.eveningShuttles}</span>
                <span className="metric-card__label">Evening Shuttles</span>
              </div>
            </div>
          </Card.Body>
        </Card>
      </section>

      <section className="home-page__upcoming" aria-label="Upcoming shuttles">
        <h2 className="home-page__subtitle mb-3">
          <Icon name={ICONS.SCHEDULE} size="md" color="primary" />
          Upcoming Shuttles
        </h2>

        {loading && <Loader label="Loading..." />}

        {error && (
          <div className="home-page__error" role="alert">
            <Icon name={ICONS.ERROR} color="danger" />
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && upcoming.length === 0 && (
          <p className="home-page__empty">No upcoming shuttles at this time.</p>
        )}

        {!loading && !error && upcoming.length > 0 && (
          <ul className="home-page__list" role="list">
            {upcoming.map((shuttle) => {
              const isBooked = activeBooking?.shuttleId === shuttle.id
              return (
                <li key={shuttle.id} className={`shuttle-item shuttle-item--live${isBooked ? ' shuttle-item--booked' : ''}`}>
                  <div className="shuttle-item__icon">
                    <Icon name={ICONS.DIRECTIONS_BUS} color="primary" />
                  </div>
                  <div className="shuttle-item__route">
                    <span className="shuttle-item__origin">{shuttle.origin}</span>
                    <Icon name={ICONS.ARROW_FORWARD} size="sm" />
                    <span className="shuttle-item__destination">{shuttle.destination}</span>
                  </div>
                  <div className="shuttle-item__time">
                    <Icon name={ICONS.SCHEDULE} size="sm" />
                    <span>{shuttle.departureTime}</span>
                  </div>
                  <div className="shuttle-item__seats">
                    <Icon name={ICONS.EVENT_SEAT} size="sm" />
                    <span>{shuttle.availableSeats}/{shuttle.capacity} seats</span>
                  </div>
                  <Badge
                    label={shuttle.type === 'morning' ? 'Morning' : 'Evening'}
                    variant={shuttle.type === 'morning' ? 'success' : 'warning'}
                    size="sm"
                  />
                  <div className="shuttle-item__actions">
                    {isBooked ? (
                      <Badge label="Booked" variant="success" />
                    ) : (
                      <>
                        <Button
                          label="Book"
                          variant="primary"
                          size="sm"
                          disabled={!isBookingEnabled(shuttle.departureTime) || !!activeBooking}
                          icon={<Icon name={ICONS.EVENT_SEAT} size="sm" />}
                          onClick={() => setConfirmShuttle(shuttle)}
                        />
                        {!isBookingEnabled(shuttle.departureTime) && (
                          <Tooltip text="Booking opens 1 hour before departure" position="left">
                            <button className="shuttle-item__info-btn" aria-label="Booking info">
                              <Icon name={ICONS.INFO} size="sm" color="secondary" />
                            </button>
                          </Tooltip>
                        )}
                      </>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {/* Confirm Booking Dialog */}
      <Modal isVisible={!!confirmShuttle} title="Confirm Booking" size="sm" onClose={() => setConfirmShuttle(null)}>
        <div className="confirm-booking">
          <p className="confirm-booking__message">
            Are you sure you want to book this shuttle?
          </p>
          {confirmShuttle && (
            <div className="confirm-booking__details">
              <div className="confirm-booking__row">
                <Icon name={ICONS.DIRECTIONS_BUS} size="sm" color="primary" />
                <span>{confirmShuttle.origin} → {confirmShuttle.destination}</span>
              </div>
              <div className="confirm-booking__row">
                <Icon name={ICONS.SCHEDULE} size="sm" />
                <span>{confirmShuttle.departureTime}</span>
              </div>
            </div>
          )}
          <div className="confirm-booking__actions">
            <Button label="Cancel" variant="ghost" size="sm" onClick={() => setConfirmShuttle(null)} />
            <Button label="Proceed to Book" variant="primary" size="sm" loading={booking} onClick={handleConfirmBook} />
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default HomePage
