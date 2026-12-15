import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { roadImage } from '../utils/carImages'

const CATEGORIES = ['Economy', 'SUV', 'Luxury', 'Family']

const LOCATIONS = [
    'Nablus City Center',
    'Rafidia, Main Boulevard',
    'Al-Makhfiya District',
    'An-Najah University',
]

const inputClass =
    'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 transition-colors focus:border-navy focus:bg-white focus:outline-none'

const labelClass = 'mb-1.5 block text-sm font-medium text-gray-700'

const SearchCar = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const today = new Date().toLocaleDateString('en-CA')

    const [pickup, setPickup] = useState(searchParams.get('pickup') ?? '')
    const [returnDate, setReturnDate] = useState(searchParams.get('return') ?? '')
    const [location, setLocation] = useState(LOCATIONS[0])
    const [category, setCategory] = useState(
        searchParams.get('category') ?? CATEGORIES[0],
    )
    const [error, setError] = useState('')

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!pickup || !returnDate) {
            setError('Please choose both dates.')
            return
        }

        if (returnDate <= pickup) {
            setError('Return date must be after the pick-up date.')
            return
        }

        const params = new URLSearchParams({
            pickup,
            return: returnDate,
            location,
            category,
        })

        navigate(`/cars?${params}`)
    }

    return (
        <main className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden px-4 py-12">
            <img
                src={roadImage}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />

            <div className="relative w-full max-w-xl rounded-2xl border border-gray-100 bg-white p-8 shadow-xl sm:p-10">
                <div className="mb-8 text-center">
                    <h1 className="mb-2 text-3xl font-bold text-navy">Find Your Car</h1>
                    <p className="text-gray-500">Pick your dates and car type.</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="pickup" className={labelClass}>
                                Pick-up date
                            </label>
                            <input
                                id="pickup"
                                type="date"
                                min={today}
                                value={pickup}
                                onChange={(e) => setPickup(e.target.value)}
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
                                min={pickup || today}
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

                    <div>
                        <label htmlFor="category" className={labelClass}>
                            Car type
                        </label>
                        <select
                            id="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className={inputClass}
                        >
                            {CATEGORIES.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <button
                        type="submit"
                        className="mt-2 w-full rounded-xl bg-brand py-3.5 text-lg font-semibold text-white shadow-md transition-colors hover:bg-brand-dark"
                    >
                        Search Cars
                    </button>
                </form>
            </div>
        </main>
    )
}

export default SearchCar