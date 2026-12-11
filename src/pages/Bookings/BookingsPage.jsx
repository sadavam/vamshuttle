import { useState, useMemo, useEffect } from 'react'
import Icon from '../../components/common/Icon'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Loader from '../../components/common/Loader'
import Tooltip from '../../components/common/Tooltip'
import Modal from '../../components/common/Modal'
import { ICONS } from '../../assets/icons/icons'
import { BRANCHES } from '../../constants/branches'
import useShuttles from '../../hooks/useShuttles'
import { bookingService } from '../../services/bookingService'
import { isBookingEnabled } from '../../utils/isBookingEnabled'
import { useBooking } from '../../contexts/BookingContext'
import { useSettings } from '../../contexts/SettingsContext'

const TABS = [
  { key: 'current', label: 'Upcoming Bookings' },
  { key: 'past', label: 'Past Bookings' },
]

const FILTERS = [
  { key: 'morning', label: 'Morning' },
  { key: 'evening', label: 'Evening' },
]

const BRANCH_OPTIONS = Object.values(BRANCHES)

function BookingsPage() {
  const { shuttles, loading, error, refetch } = useShuttles()
  const { activeBooking, bookShuttle } = useBooking()
  const [activeTab, setActiveTab] = useState('current')
  const [activeFilter, setActiveFilter] = useState('morning')
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES.VAM_TOWERS)
  const [editingBranch, setEditingBranch] = useState(false)
  const [pastBookings, setPastBookings] = useState([])
  const [bookingsLoading, setBookingsLoading] = useState(true)
  const [confirmShuttle, setConfirmShuttle] = useState(null)
  const [booking, setBooking] = useState(false)

  const today = new Date()
  const formattedDate = today.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  useEffect(() => {
    bookingService.getAll()
      .then((res) => setPastBookings(res.data))
      .catch(() => setPastBookings([]))
      .finally(() => setBookingsLoading(false))
  }, [])

  const filteredShuttles = useMemo(() => {
    if (activeFilter === 'morning') {
      return shuttles.filter((s) => s.type === 'morning')
    }
    return shuttles.filter((s) => s.type === 'evening' && s.branch === selectedBranch)
  }, [shuttles, activeFilter, selectedBranch])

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
    <div className="bookings-page">
      <div className="bookings-page__top">
        <h1 className="bookings-page__title">Bookings</h1>
        <p className="bookings-page__date">
          <Icon name={ICONS.CALENDAR} size="sm" />
          <span>{formattedDate}</span>
        </p>
        <p className="bookings-page__note">Bookings are available for today&apos;s shuttles only. No advance booking.</p>
      </div>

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

      {/* Tabs */}
      <div className="bookings-page__tabs" role="tablist" aria-label="Booking tabs">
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

      {/* Upcoming Bookings Tab */}
      {activeTab === 'current' && (
        <section className="bookings-page__section" role="tabpanel" aria-label="Upcoming bookings">
          <div className="bookings-page__header">
            <h2 className="bookings-page__subtitle">Book a Shuttle</h2>
            <div className="bookings-page__filters" role="group" aria-label="Filter shuttles by type">
              {FILTERS.map((filter) => (
                <Button
                  key={filter.key}
                  label={filter.label}
                  variant={activeFilter === filter.key ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setActiveFilter(filter.key)}
                />
              ))}
            </div>
          </div>

          {/* Branch Selector — only for evening */}
          {activeFilter === 'evening' && (
            <div className="bookings-page__branch-selector">
              <div className="branch-selector">
                <Icon name={ICONS.LOCATION_ON} size="sm" color="primary" />
                <span className="branch-selector__label">Branch:</span>
                {editingBranch ? (
                  <div className="branch-selector__options" role="group" aria-label="Select branch">
                    {BRANCH_OPTIONS.map((branch) => (
                      <Button
                        key={branch}
                        label={branch}
                        variant={selectedBranch === branch ? 'primary' : 'ghost'}
                        size="sm"
                        onClick={() => {
                          setSelectedBranch(branch)
                          setEditingBranch(false)
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <>
                    <span className="branch-selector__value">{selectedBranch}</span>
                    <button
                      className="branch-selector__edit"
                      onClick={() => setEditingBranch(true)}
                      aria-label="Change branch"
                    >
                      <Icon name={ICONS.EDIT} size="sm" />
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {loading && <Loader label="Loading shuttles..." />}

          {error && (
            <div className="bookings-page__error" role="alert">
              <Icon name={ICONS.ERROR} color="danger" />
              <span>{error}</span>
            </div>
          )}

          {!loading && !error && filteredShuttles.length === 0 && (
            <p className="bookings-page__empty">No shuttles available for the selected filter.</p>
          )}

          {!loading && !error && filteredShuttles.length > 0 && (
            <ul className="bookings-page__list" role="list">
              {filteredShuttles.map((shuttle) => {
                const isBooked = activeBooking?.shuttleId === shuttle.id
                return (
                  <li key={shuttle.id} className={`shuttle-item${isBooked ? ' shuttle-item--booked' : ''}`}>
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
      )}

      {/* Past Bookings Tab */}
      {activeTab === 'past' && (
        <section className="bookings-page__section" role="tabpanel" aria-label="Past bookings">
          {bookingsLoading && <Loader label="Loading bookings..." />}

          {!bookingsLoading && pastBookings.length === 0 && (
            <p className="bookings-page__empty">No past bookings found.</p>
          )}

          {!bookingsLoading && pastBookings.length > 0 && (
            <ul className="bookings-page__list" role="list">
              {pastBookings.map((b) => (
                <li key={b.id} className="booking-item">
                  <Icon name={ICONS.BOARDING_PASS} color="secondary" />
                  <span className="booking-item__shuttle">
                    {b.shuttle ? `${b.shuttle.origin} → ${b.shuttle.destination}` : `Shuttle ${b.shuttleId}`}
                  </span>
                  <Badge
                    label={b.status}
                    variant={b.status === 'confirmed' ? 'success' : b.status === 'onboarded' ? 'info' : 'neutral'}
                    size="sm"
                  />
                  <span className="booking-item__date">
                    {new Date(b.bookedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    {' • '}
                    {b.shuttle?.departureTime || new Date(b.bookedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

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

export default BookingsPage
