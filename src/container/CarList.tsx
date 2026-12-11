import { useEffect, useState } from 'react'
import CarCard from '../component/CarCard'
import type { Car } from '../types/car'

const CarList = () => {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/cars`,
        )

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

    void fetchData()
  }, [])

  if (loading) {
    return <p className="p-8">Loading cars...</p>
  }

  if (error) {
    return <p className="p-8 text-red-600">{error}</p>
  }

  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Car Listing</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </main>
  )
}

export default CarList