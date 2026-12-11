import { useEffect, useState } from 'react'
import type { Car } from '../types/car'

export const useCars = () => {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/cars`)

        if (!response.ok) {
          throw new Error('Failed to fetch cars')
        }

        const data: Car[] = await response.json()
        setCars(data)
      } catch {
        setError('Could not load cars. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    void fetchCars()
  }, [])

  return { cars, loading, error }
}