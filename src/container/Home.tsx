import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import hero from '../assets/cars/car-1.jpg'
import CarCard from '../component/CarCard'
import { useCars } from '../hooks/useCars'
import { useFavorites } from '../hooks/useFavorites'
function Home() {
  const navigate = useNavigate()
  const [carType, setCarType] = useState('SUV')
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const { cars, loading, error: carsError } = useCars()
  const { toggleFavorite, isFavorite } = useFavorites()
  const [error, setError] = useState('')
  return (
    <div>
      <section
        className="h-[450px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0.35), rgba(255,255,255,0.55) 50%, white 100%), url(${hero})`,
        }}
      >
        <h1 className="px-4 text-center text-4xl font-bold text-navy">
          Your Road Starts Here.
        </h1>
      </section>
      <div className="relative -mt-16 mx-auto max-w-5xl bg-white rounded-xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label>Pick-up Date</label>
          <input
            type="date"
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            className="border rounded-lg p-3 w-full"
          />
        </div>
        <div>
          <label>Return Date </label>
          <input
            type="date"
            value={returnDate}
            min={pickupDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="border rounded-lg p-3 w-full"
          />
        </div>
        <div>
          <label>Car Type</label>

          <select
            value={carType}
            onChange={(e) => setCarType(e.target.value)}
            className="border rounded-lg p-3 w-full"
          >
            <option>SUV</option>
            <option>Luxury</option>
            <option>Economy</option>
            <option>Family</option>
          </select>
        </div>
        <button
          onClick={() => {
            if (!pickupDate || !returnDate) {
              setError('Please select both dates')
              return
            }

            if (returnDate < pickupDate) {
              setError('Invalid return date')
              return
            }

            navigate(
              `/cars?category=${carType}&pickup=${pickupDate}&return=${returnDate}`,
            )
          }}
          className="bg-brand text-navy rounded-full p-3 font-bold hover:bg-brand-dark"
        >
          Search Cars →
        </button>
        {error && <p className="text-sm text-red-600 md:col-span-4">{error}</p>}
      </div>
      <section className="max-w-5xl mx-auto mt-12 px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Popular Cars</h2>

          <button
            onClick={() => navigate('/cars')}
            className="text-navy font-semibold"
          >
            See all cars →
          </button>
        </div>
        {loading && <p>Loading cars...</p>}
        {carsError && <p className="text-red-600">{carsError}</p>}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cars.slice(0, 3).map((car) => (
            <CarCard
              key={car.id}
              car={car}
              isFavorite={isFavorite(car.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </section>
      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 py-16 px-4">
        <div>
          <h3 className="font-bold text-navy">⏱ Easy Booking</h3>
          <p className="text-gray-600">Book in 1 minute.</p>
        </div>

        <div>
          <h3 className="font-bold text-navy">✓ Fair Prices</h3>
          <p className="text-gray-600">No hidden fees.</p>
        </div>

        <div>
          <h3 className="font-bold text-navy">🎧 24/7 Support</h3>
          <p className="text-gray-600">We are always here.</p>
        </div>
      </section>
    </div>
  )
}
export default Home
