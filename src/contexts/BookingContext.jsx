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
    bookingService.getAll()
      .then((res) => {
        const today = new Date().toISOString().split('T')[0]
        const existing = res.data.find(
          (b) => b.userId === user.id && b.status === 'confirmed' && b.bookedAt?.startsWith(today)
        )
        if (existing) setActiveBooking(existing)
      })
      .catch(() => {})
  }, [user])

  const bookShuttle = useCallback(async (shuttle, onSuccess) => {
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
    const res = await bookingService.create(bookingData)
    setActiveBooking(res.data)
    setToast({ message: 'Your booking is confirmed successfully!', variant: 'success' })
    onSuccess?.()
    return res.data
  }, [user])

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
