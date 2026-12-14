import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CheckList from '../component/CheckList'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  FuelIcon,
  GavelIcon,
  GearIcon,
  HeartIcon,
  SeatIcon,
  ShieldCheckIcon,
  SnowflakeIcon,
} from '../component/Icons'
import SpecCard from '../component/SpecCard'
import { useCar } from '../hooks/useCar'
import { useFavorites } from '../hooks/useFavorites'
import { getCarImage, interiorImage, roadImage } from '../utils/carImages'

// The API does not have these details yet, so we show the same ones for every car
const specs = [
  { icon: <SeatIcon className="h-6 w-6" />, label: 'Capacity', value: '5 Seats' },
  { icon: <GearIcon className="h-6 w-6" />, label: 'Gearbox', value: 'Automatic' },
  { icon: <FuelIcon className="h-6 w-6" />, label: 'Powertrain', value: 'Petrol' },
  { icon: <SnowflakeIcon className="h-6 w-6" />, label: 'Climate', value: 'Air Conditioning' },
]

const rentalRules = ['Driver must be 21+', 'Valid driving license', 'Deposit: $300 (refunded)']

const included = ['Unlimited mileage', 'Basic insurance', '24/7 help']

const ONE_DAY = 1000 * 60 * 60 * 24

// Date → "2026-11-05" (the format that <input type="date"> uses)
const toInputDate = (date: Date) => date.toISOString().slice(0, 10)

// How many days between the two dates (0 if a date is missing)
const countDays = (pickupDate: string, returnDate: string) => {
  if (!pickupDate || !returnDate) {
    return 0
  }

  const difference = new Date(returnDate).getTime() - new Date(pickupDate).getTime()
  return difference / ONE_DAY
}

// 85 → "85" and 797.8 → "797.80"
const formatPrice = (price: number) => {
  return Number.isInteger(price) ? String(price) : price.toFixed(2)
}

const CarDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { car, loading, error } = useCar(id)
  const { toggleFavorite, isFavorite } = useFavorites()

  // Start with today → 4 days later, like in the design
  const [pickupDate, setPickupDate] = useState(toInputDate(new Date()))
  const [returnDate, setReturnDate] = useState(toInputDate(new Date(Date.now() + 4 * ONE_DAY)))
  const [selectedImage, setSelectedImage] = useState(0)

  if (loading) {
    return <p className="mx-auto max-w-7xl px-8 py-12">Loading car...</p>
  }

  if (error || !car) {
    return (
      <main className="mx-auto max-w-7xl px-8 py-12">
        <p className="text-red-600">{error || 'Car not found.'}</p>
        <Link to="/cars" className="mt-4 inline-flex items-center gap-2 text-lg">
          <ArrowLeftIcon className="h-5 w-5" />
          Back to cars
        </Link>
      </main>
    )
  }

  const price = Number(car.pricePerDay)
  const days = countDays(pickupDate, returnDate)
  const total = days * price
  const favorite = isFavorite(car.id)
  const images = [getCarImage(car.id), interiorImage, roadImage]

  const handleBookNow = () => {
    navigate(`/booking?carId=${car.id}&pickup=${pickupDate}&return=${returnDate}`)
  }

  return (
    <main className="mx-auto max-w-[1504px] px-4 py-12 sm:px-8">
      <Link to="/cars" className="inline-flex items-center gap-3 text-lg hover:underline">
        <ArrowLeftIcon className="h-5 w-5" />
        Back to cars
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        {/* Photos */}
        <div className="min-w-0 lg:col-span-7">
          <img
            src={images[selectedImage]}
            alt={car.name}
            className="h-72 w-full rounded-3xl object-cover sm:h-[562px]"
          />

          <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-5">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setSelectedImage(index)}
                className={
                  index === selectedImage
                    ? 'min-w-0 overflow-hidden rounded-2xl border-2 border-navy'
                    : 'min-w-0 overflow-hidden rounded-2xl border-2 border-transparent'
                }
              >
                <img src={image} alt={`${car.name} photo ${index + 1}`} className="h-20 w-full object-cover sm:h-[120px]" />
              </button>
            ))}
          </div>
        </div>

        {/* Booking box */}
        <div className="h-fit min-w-0 rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 lg:col-span-5">
          <h1 className="text-3xl font-bold sm:text-4xl">{car.name}</h1>

          <p className="mt-8 sm:mt-10">
            <span className="text-4xl font-bold text-brand sm:text-5xl">${formatPrice(price)}</span>
            <span className="text-2xl"> / day</span>
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="rounded-2xl border border-stone-200 bg-stone-100 px-5 py-4 text-sm text-slate-600">
              Pick-up date
              <span className="mt-2 flex items-center gap-3">
                <CalendarIcon className="h-5 w-5 shrink-0 text-brand" />
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="date-input w-full bg-transparent text-lg font-semibold text-navy outline-none"
                />
              </span>
            </label>

            <label className="rounded-2xl border border-stone-200 bg-stone-100 px-5 py-4 text-sm text-slate-600">
              Return date
              <span className="mt-2 flex items-center gap-3">
                <CalendarIcon className="h-5 w-5 shrink-0 text-brand" />
                <input
                  type="date"
                  value={returnDate}
                  min={pickupDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="date-input w-full bg-transparent text-lg font-semibold text-navy outline-none"
                />
              </span>
            </label>
          </div>

          <div className="mt-8 flex items-center justify-between rounded-2xl border border-stone-200 bg-stone-100 px-5 py-6">
            {days > 0 ? (
              <>
                <span className="text-lg">
                  {days} days × ${formatPrice(price)}
                </span>
                <span className="text-2xl font-bold">${formatPrice(total)} total</span>
              </>
            ) : (
              <span className="text-slate-500">Choose a return date after the pick-up date</span>
            )}
          </div>

          <div className="mt-10 flex items-center gap-4">
            <button
              type="button"
              onClick={handleBookNow}
              disabled={days <= 0}
              className="flex flex-1 items-center justify-center gap-3 rounded-full bg-brand py-5 text-xl font-bold hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              Book Now
              <ArrowRightIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite(car.id)}
              aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
              className="flex h-[70px] w-[70px] items-center justify-center rounded-full border border-stone-200 bg-stone-100"
            >
              <HeartIcon className={favorite ? 'h-7 w-7 fill-brand text-brand' : 'h-7 w-7'} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {specs.map((spec) => (
          <SpecCard key={spec.label} icon={spec.icon} label={spec.label} value={spec.value} />
        ))}
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <CheckList icon={<GavelIcon className="h-6 w-6" />} title="Rental Rules" items={rentalRules} />
        <CheckList icon={<ShieldCheckIcon className="h-6 w-6" />} title="Included" items={included} />
      </div>
    </main>
  )
}

export default CarDetails
