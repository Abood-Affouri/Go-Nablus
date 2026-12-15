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

const CATEGORIES = ['Economy', 'SUV', 'Luxury', 'Family']
const MIN_PRICE = 50
const MAX_PRICE = 200

const CarList = () => {
  const { cars, loading, error } = useCars()
  const { toggleFavorite, isFavorite } = useFavorites()
  const [searchParams] = useSearchParams()
  const [sortBy, setSortBy] = useState<SortOption>('price')
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE)

  const pickup = searchParams.get('pickup')
  const returnDate = searchParams.get('return')
  const categoryFromUrl = searchParams.get('category')

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    categoryFromUrl ? [categoryFromUrl] : [],
  )

  const toggleCategory = (category: string) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    )
  }

  if (loading) {
    return <p className="p-8">Loading cars...</p>
  }

  if (error) {
    return <p className="p-8 text-red-600">{error}</p>
  }

  const visibleCars = cars
    .filter(
      (car) =>
        (selectedCategories.length === 0 ||
          selectedCategories.includes(car.category)) &&
        Number(car.pricePerDay) <= maxPrice,
    )
    .sort((a, b) =>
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
                to={`/search?${searchParams}`}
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

      <div className="flex flex-col items-start gap-8 lg:flex-row">
        <aside className="w-full shrink-0 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:w-[260px]">
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-navy">
              Car type
            </legend>

            <div className="space-y-2">
              {CATEGORIES.map((category) => (
                <label
                  key={category}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-600 hover:text-navy"
                >
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => toggleCategory(category)}
                    className="h-4 w-4 cursor-pointer accent-navy"
                  />
                  {category}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="max-price"
                className="text-sm font-semibold text-navy"
              >
                Price per day
              </label>
              <span className="text-sm text-gray-500">Up to ${maxPrice}</span>
            </div>

            <input
              id="max-price"
              type="range"
              min={MIN_PRICE}
              max={MAX_PRICE}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full cursor-pointer accent-brand"
            />

            <div className="mt-2 flex justify-between text-xs text-gray-500">
              <span>${MIN_PRICE} / day</span>
              <span>${MAX_PRICE} / day</span>
            </div>
          </div>
        </aside>

        <section className="w-full flex-1">
          {visibleCars.length === 0 ? (
            <p className="rounded-2xl bg-white p-8 text-center text-gray-500">
              No cars match your filters.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {visibleCars.map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                  isFavorite={isFavorite(car.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default CarList