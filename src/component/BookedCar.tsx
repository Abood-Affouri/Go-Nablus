import type { Car } from '../types/car'
import { getCarImage } from '../utils/carImages'

type BookedCarProps = {
    days: number
    carPrice: number
    handleSubmit: () => void
    selectedCar: Car
}

const BookedCar = ({
    days,
    carPrice,
    handleSubmit,
    selectedCar,
}: BookedCarProps) => {
    const total = days * carPrice

    return (
        <div className="flex flex-1 flex-col gap-4 rounded-xl bg-white p-4">
            <img
                src={getCarImage(selectedCar.id)}
                alt={selectedCar.name}
                className="aspect-[16/10] w-full rounded-lg object-cover"
            />

            <h2 className="text-2xl font-bold text-navy">{selectedCar.name}</h2>
            <p>Price: ${carPrice} / day</p>
            <p>Rental duration: {days} days</p>
            <p className="text-lg font-bold text-navy">Total: ${total}</p>

            <button
                type="button"
                onClick={handleSubmit}
                className="rounded-lg bg-navy p-3 font-medium text-white transition-colors hover:bg-navy/90"
            >
                Continue
            </button>
        </div>
    )
}

export default BookedCar