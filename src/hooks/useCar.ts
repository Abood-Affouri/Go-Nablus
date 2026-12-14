import { useEffect, useState } from 'react'
import type { Car } from '../types/car'

// Gets one car by its id (used in the Car Details page)
export const useCar = (id: string | undefined) => {
  const [car, setCar] = useState<Car | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/cars/${id}`)

        if (!response.ok) {
          throw new Error('Failed to fetch car')
        }

        const data: Car = await response.json()
        setCar(data)
      } catch {
        setError('Could not load this car. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    void fetchCar()
  }, [id])

  return { car, loading, error }
}
