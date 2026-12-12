import CarCard from '../component/CarCard'
import { useCars } from '../hooks/useCars'
import { useFavorites } from '../hooks/useFavorites'

const CarList = () => {
  const { cars, loading, error } = useCars()
  const { toggleFavorite, isFavorite } = useFavorites()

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