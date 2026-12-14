import type { Car } from '../types/car'
import { Link } from 'react-router-dom'
type CarCardProps = {
  car: Car
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
}

const CarCard = ({ car, isFavorite, onToggleFavorite }: CarCardProps) => {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow">
      <img
        src={car.image}
        alt={car.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-bold">{car.name}</h2>
          <button
            type="button"
            onClick={() => onToggleFavorite(car.id)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '♥' : '♡'}
          </button>
        </div>

        <p className="text-gray-600">
          {car.brand} · {car.category}
        </p>
        <p className="mt-2 font-semibold">
          {car.pricePerDay} / day
        </p>
      </div>
    </article>
  )
}

export default CarCard