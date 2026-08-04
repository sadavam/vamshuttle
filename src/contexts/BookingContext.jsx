import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { bookingService } from '../services/bookingService'
import { useAuth } from './AuthContext'

const BookingContext = createContext(null)

function generateOTP() {
  return String(Math.floor(1000 + Math.random() * 9000))
}

function BookingProvider({ children }) {
  const { user } = useAuth()
  const [activeBooking, setActiveBooking] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!user) return

    function checkActiveBooking() {
      bookingService.getAll()
        .then((res) => {
          const today = new Date().toISOString().split('T')[0]
          const existing = res.data.find(
            (b) => b.userId === user.id && (b.status === 'confirmed' || b.status === 'onboarded') && b.bookedAt?.startsWith(today)
          )
          setActiveBooking(existing || null)
        })
        .catch(() => {})
    }

    checkActiveBooking()
    const interval = setInterval(checkActiveBooking, 5000)
    return () => clearInterval(interval)
  }, [user])

  const bookShuttle = useCallback(async (shuttle, onSuccess) => {
    if (activeBooking) {
      setToast({ message: 'You already have a booking for today.', variant: 'danger' })
      return null
    }
    const today = new Date().toISOString().split('T')[0]
    const res = await bookingService.getAll()
    const existing = res.data.find(
      (b) => b.userId === user.id && (b.status === 'confirmed' || b.status === 'onboarded') && b.bookedAt?.startsWith(today)
    )
    if (existing) {
      setActiveBooking(existing)
      setToast({ message: 'You already have a booking for today.', variant: 'danger' })
      return null
    }

    const otp = generateOTP()
    const bookingData = {
      userId: user.id,
      shuttleId: shuttle.id,
      status: 'confirmed',
      otp,
      bookedAt: new Date().toISOString(),
      onboardedAt: null,
      shuttle,
    }
    const createRes = await bookingService.create(bookingData)
    setActiveBooking(createRes.data)
    setToast({ message: 'Your booking is confirmed successfully!', variant: 'success' })
    onSuccess?.()
    return createRes.data
  }, [user, activeBooking])

  const clearToast = useCallback(() => setToast(null), [])

  return (
    <BookingContext.Provider value={{ activeBooking, bookShuttle, toast, clearToast }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  return useContext(BookingContext)
}

export default BookingProvider
