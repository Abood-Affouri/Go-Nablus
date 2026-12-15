import { useState } from 'react'
import type { Booking } from '../types/booking'
import { getCarImage } from '../utils/carImages'
import { CalendarIcon } from './Icons'

type BookingCardProps = {
  booking: Booking
  isPast: boolean
}

// "2026-11-05T10:00:00Z" → "Nov 5"
const formatShortDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

// "2026-11-09T10:00:00Z" → "Nov 9, 2026"
const formatLongDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const BookingCard = ({ booking, isPast }: BookingCardProps) => {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-center">
        <img
          src={getCarImage(booking.carId)}
          alt={booking.carName}
          className="h-40 w-full rounded-xl object-cover xl:w-60"
        />

        <div className="flex-1">
          <h2 className="text-2xl font-medium">{booking.carName}</h2>

          <p className="mt-3 flex items-center gap-3 text-lg">
            <CalendarIcon className="h-5 w-5 text-slate-500" />
            {formatShortDate(booking.pickupDate)} -{' '}
            {formatLongDate(booking.returnDate)}
          </p>

          {isPast ? (
            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-1 text-sm font-semibold text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              Completed
            </span>
          ) : (
            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1 text-sm font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Confirmed
            </span>
          )}
        </div>

        <p className="text-4xl font-bold">${Number(booking.totalPrice)}</p>

        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="rounded-full bg-brand px-8 py-4 text-lg hover:bg-brand-dark"
        >
          {showDetails ? 'Hide Details' : 'View Details'}
        </button>
      </div>

      {showDetails && (
        <div className="mt-6 rounded-xl bg-stone-100 p-5 text-lg">
          <p>Booking number: #{booking.id}</p>
          <p>Customer: {booking.customerName}</p>
        </div>
      )}
    </article>
  )
}

export default BookingCard
