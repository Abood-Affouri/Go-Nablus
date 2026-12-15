import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './component/Header'
import Footer from './component/Footer'
import ProtectedRoute from './component/ProtectedRoute'
import Home from './container/Home'
import FAQ from './container/FAQ'
import About from './container/About'
import CarDetails from './container/CarDetails'
import CarList from './container/CarList'
import ForgotPassword from './container/ForgotPassword'
import MyBookings from './container/MyBookings'
import Login from './container/LoginPage'
import SignUp from './container/SignUp'
import ContactUs from './container/ContactUs'
import MyFavorites from './container/MyFavorites'
import SearchCar from './container/SearchCar'
import Booking from './container/Booking'
import UserProfile from './container/UserProfile'
import BookingConfirmation from './container/BookingConfirmation'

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

// Pages that only a logged-in user can open
const protectedPaths = [
  '/favorites',
  '/my-booking',
  '/booking/:id',
  '/profile',
  '/booking-confirmation',
]

function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-600">
        هذه الصفحة جاهزة لإضافة التصميم والمحتوى.
      </p>
    </main>
  )
}

// Returns the real page if it is ready, otherwise the placeholder
function getPage(path: string, title: string) {
  if (path === '/') return <Home />
  if (path === '/faq') return <FAQ />
  if (path === '/about-us') return <About />
  if (path === '/cars') return <CarList />
  if (path === '/favorites') return <MyFavorites />
  if (path === '/search') return <SearchCar />
  if (path === '/cars/:id') return <CarDetails />
  if (path === '/my-booking') return <MyBookings />
  if (path === '/forgot-password') return <ForgotPassword />
  if (path === '/login') return <Login />
  if (path === '/signup') return <SignUp />
  if (path === '/contact-us') return <ContactUs />
  if (path === '/booking/:id') return <Booking />
  if (path === '/profile') return <UserProfile />
  if (path === '/booking-confirmation') return <BookingConfirmation />
  return <PlaceholderPage title={title} />
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-cream">
        <Header />

        <div className="flex-1">
          <Routes>
            {pages.map(([path, title]) => (
              <Route
                key={path}
                path={path}
                element={
                  protectedPaths.includes(path) ? (
                    <ProtectedRoute>{getPage(path, title)}</ProtectedRoute>
                  ) : (
                    getPage(path, title)
                  )
                }
              />
            ))}
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
