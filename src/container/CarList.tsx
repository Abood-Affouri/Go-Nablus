import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import CarCard from '../component/CarCard'
import { useCars } from '../hooks/useCars'
import { useFavorites } from '../hooks/useFavorites'

const formatDate = (date: string) =>
  new Date(`${date}T00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })

type SortOption = 'price' | 'name'

const CarList = () => {
  const { cars, loading, error } = useCars()
  const { toggleFavorite, isFavorite } = useFavorites()
  const [searchParams] = useSearchParams()
  const [sortBy, setSortBy] = useState<SortOption>('price')

  const pickup = searchParams.get('pickup')
  const returnDate = searchParams.get('return')

  if (loading) {
    return <p className="p-8">Loading cars...</p>
  }

  if (error) {
    return <p className="p-8 text-red-600">{error}</p>
  }

  const sortedCars = [...cars].sort((a, b) =>
    sortBy === 'price'
      ? Number(a.pricePerDay) - Number(b.pricePerDay)
      : a.name.localeCompare(b.name),
  )

  return (
    <main className="mx-auto max-w-[1504px] px-4 py-10 sm:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-navy">
            Choose Your Car
          </h1>

          {pickup && returnDate && (
            <p className="mt-1 text-sm text-gray-500">
              {formatDate(pickup)} - {formatDate(returnDate)}
              <Link
                to="/search"
                className="ml-2 font-medium text-brand-dark hover:underline"
              >
                Change
              </Link>
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="car-sort" className="text-sm text-gray-500">
            Sort by:
          </label>
          <select
            id="car-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-navy focus:ring-1 focus:ring-navy focus:outline-none"
          >
            <option value="price">Price</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sortedCars.map((car) => (
          <CarCard
            key={car.id}
            car={car}
            isFavorite={isFavorite(car.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </main>
  )
}

export default CarList