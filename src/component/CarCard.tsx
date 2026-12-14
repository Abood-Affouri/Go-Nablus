import { Link } from 'react-router-dom'
import type { Car } from '../types/car'
import { getCarImage } from '../utils/carImages'

type CarCardProps = {
  car: Car
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
}

const CarCard = ({ car, isFavorite, onToggleFavorite }: CarCardProps) => {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow">
      <img
        src={getCarImage(car.id)}
        alt={car.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-bold">
            <Link to={`/cars/${car.id}`} className="hover:underline">
              {car.name}
            </Link>
          </h2>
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