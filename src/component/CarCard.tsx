 export type Car = {
  id: string
  name: string
  image: string
  brand: string
  category: string
  pricePerDay: string | number
}

type CarCardProps = {
  car: Car
}

const CarCard = ({ car }: CarCardProps) => {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow">
      <img
        src={car.image}
        alt={car.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">{car.name}</h2>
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