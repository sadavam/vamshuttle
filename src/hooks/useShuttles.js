import { useState, useEffect, useCallback } from 'react'
import { shuttleService } from '../services/shuttleService'
import { bookingService } from '../services/bookingService'

function useShuttles() {
  const [shuttles, setShuttles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchShuttles = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [shuttleRes, bookingRes] = await Promise.all([
        shuttleService.getAll(),
        bookingService.getAll(),
      ])
      const today = new Date().toISOString().split('T')[0]
      const todayBookings = bookingRes.data.filter(
        (b) => b.status === 'confirmed' && b.bookedAt?.startsWith(today)
      )
      const countByShuttle = todayBookings.reduce((acc, b) => {
        acc[b.shuttleId] = (acc[b.shuttleId] || 0) + 1
        return acc
      }, {})
      const enriched = shuttleRes.data.map((s) => ({
        ...s,
        availableSeats: s.capacity - (countByShuttle[s.id] || 0),
      }))
      setShuttles(enriched)
    } catch (err) {
      setError(err.message || 'Failed to fetch shuttles')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchShuttles()
  }, [fetchShuttles])

  return { shuttles, loading, error, refetch: fetchShuttles }
}

export default useShuttles
