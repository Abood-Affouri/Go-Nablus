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
      <div>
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

        <h2 className="mt-3 text-lg font-bold text-navy">{car.name}</h2>
        <p className="text-sm text-gray-500">
          {car.brand} · {car.category}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
        <p>
          <span className="text-base font-bold text-navy">
            ${Number(car.pricePerDay)}
          </span>
          <span className="text-sm text-gray-500"> / day</span>
        </p>

        <Link
          to={`/cars/${car.id}`}
          className="rounded-xl bg-navy px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-navy/90"
        >
          View
        </Link>
      </div>
    </article>
  )
}

export default CarCard