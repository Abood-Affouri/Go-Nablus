import BookingForm from '../component/BookingForm'

function Booking() {
  return (
    <main className="mx-auto max-w-[1504px] px-4 py-10 sm:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-navy">
        Book Your Car
      </h1>
      <BookingForm />
    </main>
  )
}

export default Booking
