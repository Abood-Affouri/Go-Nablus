import { useState } from 'react'
import AccountSidebar from '../component/AccountSidebar'
import BookingCard from '../component/BookingCard'
import { useBookings } from '../hooks/useBookings'
import { useAuth } from '../hooks/useAuth'

type Tab = 'upcoming' | 'past'

const MyBookings = () => {
  const { bookings, loading, error } = useBookings()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<Tab>('upcoming')

  // Show only the bookings of the logged-in user
  const myBookings = bookings.filter((booking) => booking.userId === user?.uid)

  // A booking is "upcoming" if its pick-up date has not passed yet
  const today = new Date().toLocaleDateString('en-CA')
  const upcomingBookings = myBookings.filter(
    (booking) => booking.pickupDate >= today,
  )
  const pastBookings = myBookings.filter(
    (booking) => booking.pickupDate < today,
  )

  const shownBookings =
    activeTab === 'upcoming' ? upcomingBookings : pastBookings

  const tabClass = (tab: Tab) =>
    activeTab === tab
      ? '-mb-0.5 border-b-2 border-brand pb-4 font-medium text-navy'
      : 'pb-4 text-slate-500 hover:text-navy'

  return (
    <main className="px-4 py-12 sm:px-8">
      <h1 className="text-4xl font-bold sm:text-5xl">My Bookings</h1>

      <div className="mt-10 grid gap-10 md:grid-cols-[320px_minmax(0,1fr)]">
        <AccountSidebar />

        <section>
          <div className="flex gap-10 border-b-2 border-stone-200 text-2xl">
            <button
              type="button"
              onClick={() => setActiveTab('upcoming')}
              className={tabClass('upcoming')}
            >
              Upcoming
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('past')}
              className={tabClass('past')}
            >
              Past
            </button>
          </div>

          <div className="mt-8 space-y-6">
            {loading && <p>Loading bookings...</p>}

            {error && <p className="text-red-600">{error}</p>}

            {!loading && !error && shownBookings.length === 0 && (
              <p className="text-slate-500">
                You have no {activeTab} bookings.
              </p>
            )}

            {shownBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                isPast={activeTab === 'past'}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default MyBookings
