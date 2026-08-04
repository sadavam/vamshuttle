import { useState, useEffect, useMemo, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Icon from '../../components/common/Icon'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Loader from '../../components/common/Loader'
import Toast from '../../components/common/Toast'
import { ICONS } from '../../assets/icons/icons'
import { driverService } from '../../services/driverService'
import { bookingService } from '../../services/bookingService'
import { useAuth } from '../../contexts/AuthContext'
import { useNotifications } from '../../contexts/NotificationContext'
import apiClient from '../../api/axios'

function TripDetailPage() {
  const { tripId } = useParams()
  const { user } = useAuth()
  const { addNotification } = useNotifications()
  const navigate = useNavigate()
  const [trip, setTrip] = useState(null)
  const [passengers, setPassengers] = useState([])
  const [loading, setLoading] = useState(true)
  const [otpInputs, setOtpInputs] = useState({})
  const [otpErrors, setOtpErrors] = useState({})
  const [toast, setToast] = useState(null)
  const [tripStarted, setTripStarted] = useState(false)
  const [tripCompleted, setTripCompleted] = useState(false)
  const [completing, setCompleting] = useState(false)

  const fetchData = useCallback(async () => {
    try {
      const [tripsRes, bookingsRes, usersRes] = await Promise.all([
        driverService.getTrips(user.id),
        bookingService.getAll(),
        apiClient.get('/users'),
      ])
      const currentTrip = tripsRes.data.find((t) => t.id === tripId)
      setTrip(currentTrip)

      if (currentTrip) {
        const today = new Date().toISOString().split('T')[0]
        const tripBookings = bookingsRes.data.filter(
          (b) => b.shuttleId === currentTrip.shuttleId &&
            b.bookedAt?.startsWith(today) &&
            (b.status === 'confirmed' || b.status === 'onboarded' || b.status === 'completed')
        )
        const usersMap = Object.fromEntries(usersRes.data.map((u) => [u.id, u]))
        const enriched = tripBookings.map((b) => ({
          ...b,
          userName: usersMap[b.userId]?.name || 'Unknown',
          userEmail: usersMap[b.userId]?.email || '',
        }))
        setPassengers(enriched)
      }
    } catch {
      // silent
    } finally {
      setLoading(false)
    }
  }, [user.id, tripId])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const onboardedCount = useMemo(
    () => passengers.filter((p) => p.status === 'onboarded').length,
    [passengers]
  )

  const allOnboarded = passengers.length > 0 && onboardedCount === passengers.length

  const canStartTrip = useMemo(() => {
    if (tripStarted) return false
    if (allOnboarded) return true
    if (!trip) return false
    // 5 min after departure time
    const [h, m] = trip.departureTime.split(':').map(Number)
    const now = new Date()
    const depMinutes = h * 60 + m
    const nowMinutes = now.getHours() * 60 + now.getMinutes()
    return nowMinutes >= depMinutes + 5
  }, [allOnboarded, trip, tripStarted])

  function handleOtpChange(bookingId, value) {
    setOtpInputs((prev) => ({ ...prev, [bookingId]: value }))
    setOtpErrors((prev) => ({ ...prev, [bookingId]: '' }))
  }

  async function handleVerifyOtp(passenger) {
    const enteredOtp = otpInputs[passenger.id]?.trim()
    if (!enteredOtp) {
      setOtpErrors((prev) => ({ ...prev, [passenger.id]: 'Enter OTP' }))
      return
    }
    if (enteredOtp !== passenger.otp) {
      setOtpErrors((prev) => ({ ...prev, [passenger.id]: 'Invalid OTP' }))
      return
    }
    // OTP matches — update booking status to onboarded
    try {
      await apiClient.patch(`/bookings/${passenger.id}`, {
        status: 'onboarded',
        onboardedAt: new Date().toISOString(),
      })
      setPassengers((prev) =>
        prev.map((p) => p.id === passenger.id ? { ...p, status: 'onboarded' } : p)
      )
      setOtpInputs((prev) => ({ ...prev, [passenger.id]: '' }))
      setToast({ message: `${passenger.userName} boarding confirmed!`, variant: 'success' })

      // Notify the employee
      addNotification({
        userId: passenger.userId,
        type: 'boarding_confirmed',
        title: 'Boarding Confirmed',
        message: `You have been successfully boarded on the ${trip.departureTime} shuttle from ${trip.origin}.`,
      })
    } catch {
      setOtpErrors((prev) => ({ ...prev, [passenger.id]: 'Failed to verify' }))
    }
  }

  function handleStartTrip() {
    setTripStarted(true)
    setToast({ message: 'Trip started successfully!', variant: 'success' })
  }

  async function handleCompleteTrip() {
    setCompleting(true)
    try {
      await Promise.all(
        passengers
          .filter((p) => p.status === 'onboarded')
          .map((p) =>
            apiClient.patch(`/bookings/${p.id}`, {
              status: 'completed',
              completedAt: new Date().toISOString(),
            })
          )
      )
      setPassengers((prev) => prev.map((p) =>
        p.status === 'onboarded' ? { ...p, status: 'completed' } : p
      ))
      setTripCompleted(true)
      setToast({ message: 'Trip completed successfully!', variant: 'success' })

      // Notify each onboarded passenger
      await Promise.all(
        passengers
          .filter((p) => p.status === 'onboarded')
          .map((p) =>
            addNotification({
              userId: p.userId,
              type: 'trip_completed',
              title: 'Trip Completed',
              message: `Your trip on the ${trip.departureTime} shuttle from ${trip.origin} is complete. Have a safe journey!`,
            })
          )
      )
    } catch {
      setToast({ message: 'Failed to complete trip. Try again.', variant: 'danger' })
    } finally {
      setCompleting(false)
    }
  }

  if (loading) return <Loader label="Loading trip details..." />

  if (!trip) {
    return (
      <div className="trip-detail">
        <p className="trip-detail__empty">Trip not found.</p>
        <Button label="Back to Trips" variant="ghost" onClick={() => navigate('/driver/trips')} />
      </div>
    )
  }

  return (
    <div className="trip-detail">
      <div className="trip-detail__header">
        <button className="trip-detail__back" onClick={() => navigate('/driver/trips')} aria-label="Back to trips">
          <Icon name={ICONS.ARROW_BACK} size="md" />
        </button>
        <h1 className="trip-detail__title">Trip Details</h1>
      </div>

      {/* Trip Info */}
      <div className="trip-detail__info">
        <div className="trip-detail__route">
          <Icon name={ICONS.DIRECTIONS_BUS} color="primary" size="lg" />
          <span>{trip.origin}</span>
          <Icon name={ICONS.ARROW_FORWARD} size="sm" />
          <span>{trip.destination}</span>
        </div>
        <div className="trip-detail__meta">
          <div className="trip-detail__meta-item">
            <Icon name={ICONS.SCHEDULE} size="sm" />
            <span>{trip.departureTime}</span>
          </div>
          <div className="trip-detail__meta-item">
            <Icon name={ICONS.GROUP} size="sm" />
            <span>{onboardedCount}/{passengers.length} onboarded</span>
          </div>
          <Badge
            label={trip.type === 'morning' ? 'Morning' : 'Evening'}
            variant={trip.type === 'morning' ? 'success' : 'warning'}
          />
          {tripStarted && !tripCompleted && <Badge label="Trip Started" variant="info" />}
          {tripCompleted && <Badge label="Trip Completed" variant="success" />}
        </div>
      </div>

      {/* Passenger List */}
      <section className="trip-detail__passengers">
        <h2 className="trip-detail__section-title">
          <Icon name={ICONS.GROUP} size="sm" color="primary" />
          Passengers ({passengers.length})
        </h2>

        {passengers.length === 0 && (
          <p className="trip-detail__empty">No passengers booked for this trip yet.</p>
        )}

        {passengers.length > 0 && (
          <ul className="trip-detail__list" role="list">
            {passengers.map((passenger) => (
              <li
                key={passenger.id}
                className={`passenger-card${passenger.status === 'onboarded' ? ' passenger-card--onboarded' : ''}${passenger.status === 'completed' ? ' passenger-card--completed' : ''}`}
              >
                <div className="passenger-card__info">
                  <div className="passenger-card__avatar">
                    {passenger.userName.charAt(0).toUpperCase()}
                  </div>
                  <div className="passenger-card__details">
                    <span className="passenger-card__name">{passenger.userName}</span>
                    <span className="passenger-card__email">{passenger.userEmail}</span>
                  </div>
                </div>

                {(passenger.status === 'onboarded' || passenger.status === 'completed') ? (
                  <div className="passenger-card__status">
                    <Icon name={ICONS.CHECK_CIRCLE} variant="filled" color={passenger.status === 'completed' ? 'secondary' : 'success'} />
                    <span>{passenger.status === 'completed' ? 'Completed' : 'Boarded'}</span>
                  </div>
                ) : (
                  <div className="passenger-card__otp-form">
                    <input
                      className={`passenger-card__otp-input${otpErrors[passenger.id] ? ' passenger-card__otp-input--error' : ''}`}
                      type="text"
                      maxLength="4"
                      placeholder="Enter OTP"
                      value={otpInputs[passenger.id] || ''}
                      onChange={(e) => handleOtpChange(passenger.id, e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleVerifyOtp(passenger)}
                      aria-label={`OTP for ${passenger.userName}`}
                      disabled={tripStarted}
                    />
                    <Button
                      label="Verify"
                      variant="primary"
                      size="sm"
                      onClick={() => handleVerifyOtp(passenger)}
                      disabled={tripStarted}
                    />
                    {otpErrors[passenger.id] && (
                      <span className="passenger-card__otp-error" role="alert">
                        {otpErrors[passenger.id]}
                      </span>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Trip Actions */}
      <div className="trip-detail__actions">
        {!tripCompleted && (
          <Button
            label={tripStarted ? 'Trip In Progress' : 'Start Trip'}
            variant="primary"
            size="lg"
            disabled={!canStartTrip}
            icon={<Icon name={ICONS.ROUTE} size="sm" />}
            onClick={handleStartTrip}
          />
        )}
        {tripStarted && !tripCompleted && (
          <Button
            label="Complete Trip"
            variant="success"
            size="lg"
            loading={completing}
            icon={<Icon name={ICONS.CHECK_CIRCLE} size="sm" />}
            onClick={handleCompleteTrip}
          />
        )}
        {tripCompleted && (
          <div className="trip-detail__completed">
            <Icon name={ICONS.CHECK_CIRCLE} variant="filled" color="success" size="lg" />
            <span>Trip Completed</span>
          </div>
        )}
        {!canStartTrip && !tripStarted && passengers.length > 0 && (
          <p className="trip-detail__hint">
            <Icon name={ICONS.INFO} size="sm" color="secondary" />
            Start Trip enables when all passengers are onboarded or 5 minutes after departure.
          </p>
        )}
      </div>

      {toast && <Toast message={toast.message} variant={toast.variant} onClose={() => setToast(null)} />}
    </div>
  )
}

export default TripDetailPage
