

import { useEffect, useState } from 'react'
import type { Car } from '../types/car'

export const useCar = (id: string | undefined) => {
  const [car, setCar] = useState<Car | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCar = async () => {
      if (!id) {
        setError('Car ID not found')
        setLoading(false)
        return
      }

      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/cars/${id}`)

        if (!response.ok) {
          throw new Error('Failed to fetch car')
        }

        const data: Car = await response.json()
        setCar(data)
      } catch {
        setError('Could not load car. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    void fetchCar()
  }, [id])

  return { car, loading, error }
}



