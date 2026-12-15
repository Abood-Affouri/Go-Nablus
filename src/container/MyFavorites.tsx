import { Link } from 'react-router-dom'
import AccountSidebar from '../component/AccountSidebar'
import CarCard from '../component/CarCard'
import { useCars } from '../hooks/useCars'
import { useFavorites } from '../hooks/useFavorites'

const MyFavorites = () => {
    const { cars, loading, error } = useCars()
    const { favorites, toggleFavorite, isFavorite } = useFavorites()

    const favoriteCars = cars.filter((car) => favorites.includes(car.id))

    return (
        <main className="mx-auto max-w-[1504px] px-4 py-10 sm:px-8">
            <h1 className="mb-8 text-3xl font-bold tracking-tight text-navy">
                My Favorites
            </h1>

            <div className="grid items-start gap-10 md:grid-cols-[320px_1fr]">
                <AccountSidebar />

                <section>
                    {loading && <p className="text-gray-500">Loading cars...</p>}

                    {error && <p className="text-red-600">{error}</p>}

                    {!loading && !error && favoriteCars.length === 0 && (
                        <div className="rounded-2xl bg-white p-8 text-center">
                            <p className="text-gray-500">You have no favorite cars yet.</p>
                            <Link
                                to="/cars"
                                className="mt-4 inline-block rounded-xl bg-navy px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-navy/90"
                            >
                                Browse cars
                            </Link>
                        </div>
                    )}

                    {favoriteCars.length > 0 && (
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {favoriteCars.map((car) => (
                                <CarCard
                                    key={car.id}
                                    car={car}
                                    isFavorite={isFavorite(car.id)}
                                    onToggleFavorite={toggleFavorite}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    )
}

export default MyFavorites