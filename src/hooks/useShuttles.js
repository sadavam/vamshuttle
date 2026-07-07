import { useState, useEffect, useCallback } from 'react'
import { shuttleService } from '../services/shuttleService'

function useShuttles() {
  const [shuttles, setShuttles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchShuttles = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await shuttleService.getAll()
      setShuttles(response.data)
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
