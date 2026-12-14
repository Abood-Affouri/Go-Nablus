import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import CarList from './container/CarList'
import Booking from './container/Booking';
import BookingConfirmation from './container/BookingConfirmation';


import UserProfile from './container/UserProfile';






const pages = [
  ['/', 'Home'],
  ['/faq', 'FAQ'],
  ['/about-us', 'About Us'],
  ['/cars', 'Car Listing'],
  ['/favorites', 'My Favorites'],
  ['/search', 'Search for a Car'],
  ['/cars/:id', 'Car Details'],
  ['/my-booking', 'My Booking'],
  ['/forgot-password', 'Forgot Password'],
  ['/booking/:id', 'Booking'],
  ['/profile', 'User Profile'],
  ['/booking-confirmation', 'Booking Confirmation'],
  ['/login', 'Login'],
  ['/signup', 'Signup'],
  ['/contact-us', 'Contact Us'],
]

function PlaceholderPage({ title }: { title: string }) {  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-600">هذه الصفحة جاهزة لإضافة التصميم والمحتوى.</p>
    </main>
  )
}

function App() {
  return (

    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <nav className="flex flex-wrap gap-4 border-b bg-white p-4">
          {pages.map(([path, title]) =>
            path.includes(':') ? null : (
              <Link
                key={path}
                to={path}
                className="text-sm text-blue-700 hover:underline"
              >
                {title}
              </Link>
            ),
          )}
        </nav>

        <Routes>
          {pages.map(([path, title]) => (
            <Route
              key={path}
              path={path}
              element=
              {
  

         path === '/cars' ? <CarList /> :
         path === '/booking/:id' ? <Booking /> :
         path === '/booking-confirmation' ? <BookingConfirmation /> :  <PlaceholderPage title={title} />      

         
              }
            />
          ))}
        </Routes>
      </div>
    </BrowserRouter>


  )
}

export default App;