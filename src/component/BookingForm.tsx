import { useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import BookedCar from './BookedCar'
import { useCar } from '../hooks/useCar'
import { useAuth } from '../hooks/useAuth'

const LOCATIONS = [
  'Nablus City Center',
  'Rafidia, Main Boulevard',
  'Al-Makhfiya District',
  'An-Najah University',
]

const inputClass =
  'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 transition-colors focus:border-navy focus:bg-white focus:outline-none'

const labelClass = 'mb-1.5 block text-sm font-medium text-gray-700'

const DAY_IN_MS = 1000 * 60 * 60 * 24

function BookingForm() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { car: selectedCar, loading, error } = useCar(id)
  const today = new Date().toLocaleDateString('en-CA')

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [pickDate, setPickDate] = useState(searchParams.get('pickup') ?? '')
  const [returnDate, setReturnDate] = useState(searchParams.get('return') ?? '')
  const [location, setLocation] = useState(LOCATIONS[0])
  const [saveError, setSaveError] = useState('')

  const difference =
    pickDate && returnDate
      ? new Date(returnDate).getTime() - new Date(pickDate).getTime()
      : 0
  const days = Math.max(Math.round(difference / DAY_IN_MS), 0)

  if (loading) {
    return <p className="text-gray-500">Loading car...</p>
  }

  if (error) {
    return <p className="text-red-600">{error}</p>
  }

  if (!selectedCar) {
    return <p className="text-gray-500">Car not found.</p>
  }

  const carPrice = Number(selectedCar.pricePerDay)

  const handleSubmit = async () => {
    setSaveError('')

    if (!name || !phone || !email || !pickDate || !returnDate) {
      setSaveError('Please fill in all the fields.')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setSaveError('Please enter a valid email.')
      return
    }

    if (!/^\+?\d{9,15}$/.test(phone)) {
      setSaveError('Please enter a valid phone number.')
      return
    }

    if (days === 0) {
      setSaveError('Return date must be after the pick-up date.')
      return
    }

    const bookingData = {
      customerName: name,
      carId: selectedCar.id,
      carName: selectedCar.name,
      pickupDate: pickDate,
      returnDate: returnDate,
      days: days,
      totalPrice: String(days * carPrice),
      phone: phone,
      email: email,
      location: location,
      userId: user?.uid,
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      })

      if (!response.ok) {
        throw new Error('Booking failed')
      }

      const savedBooking = await response.json()
      navigate('/booking-confirmation', { state: savedBooking })
    } catch {
      setSaveError('Could not save booking. Please try again.')
    }
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
      <div className="flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sarah Ahmad"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +970 59 123 4567"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. sarah@example.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pickup" className={labelClass}>
              Pick-up date
            </label>
            <input
              id="pickup"
              type="date"
              min={today}
              value={pickDate}
              onChange={(e) => setPickDate(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="return" className={labelClass}>
              Return date
            </label>
            <input
              id="return"
              type="date"
              min={pickDate || today}
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="location" className={labelClass}>
            Pick-up location
          </label>
          <select
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={inputClass}
          >
            {LOCATIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <BookedCar
          handleSubmit={handleSubmit}
          days={days}
          carPrice={carPrice}
          selectedCar={selectedCar}
        />
        {saveError && <p className="text-sm text-red-600">{saveError}</p>}
      </div>
    </div>
  )
}

export default BookingForm
