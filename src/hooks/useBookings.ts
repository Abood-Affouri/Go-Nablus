import { useEffect, useState } from 'react'
import type { Booking } from '../types/booking'

// Gets all bookings (used in the My Bookings page)
export const useBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/bookings`)

        if (!response.ok) {
          throw new Error('Failed to fetch bookings')
        }

        const data: Booking[] = await response.json()
        setBookings(data)
      } catch {
        setError('Could not load your bookings. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    void fetchBookings()
  }, [])

  return { bookings, loading, error }
}
