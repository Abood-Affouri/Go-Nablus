import { Link } from 'react-router-dom'
import type { Car } from '../types/car'
import { getCarImage } from '../utils/carImages'
import { HeartIcon } from './Icons'

type CarCardProps = {
  car: Car
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
}

const CarCard = ({ car, isFavorite, onToggleFavorite }: CarCardProps) => {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-gray-100">
        <img
          src={getCarImage(car.id)}
          alt={car.name}
          className="h-full w-full object-cover"
        />

        <button
          type="button"
          onClick={() => onToggleFavorite(car.id)}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-500 shadow-sm transition-colors hover:text-red-500"
        >
          <HeartIcon
            className={isFavorite ? 'h-4 w-4 fill-red-500 text-red-500' : 'h-4 w-4'}
          />
        </button>
      </div>

      <div className="pt-3">
        <h2 className="text-xl font-bold">
          <Link to={`/cars/${car.id}`} className="hover:underline">
            {car.name}
          </Link>
        </h2>
        <p className="text-gray-600">
          {car.brand} · {car.category}
        </p>
        <p className="mt-2 font-semibold">{car.pricePerDay} / day</p>
      </div>
    </article>
  )
}

export default CarCard