
import ForgotPassword from './container/ForgotPassword'
import MyBookings from './container/MyBookings'
import About from './container/About'
import FAQ from './container/FAQ'
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import Footer from './component/Footer'
import CarDetails from './container/CarDetails'
import CarList from './container/CarList'
import Home from './container/Home'

const pages = [
  ['/', 'Home'],
  ['/faq', 'FAQ'],
  ['/about-us', 'About Us'],
  ['/cars', 'Cars'],
  ['/favorites', 'My Favorites'],
  ['/search', 'Search'],
  ['/cars/:id', 'Car Details'],
  ['/my-booking', 'My Booking'],
  ['/forgot-password', 'Forgot Password'],
  ['/booking', 'Booking'],
  ['/profile', 'Profile'],
  ['/booking-confirmation', 'Booking Confirmation'],
  ['/login', 'Login'],
  ['/signup', 'Signup'],
  ['/contact-us', 'Contact Us'],
]

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">

        <Link to="/" className="text-2xl font-bold text-blue-900">
          Go Nablus
        </Link>

        <div className="flex flex-wrap items-center gap-5 font-semibold text-gray-700">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/cars" className="hover:text-blue-600">Cars</Link>
          <Link to="/about-us" className="hover:text-blue-600">About Us</Link>
          <Link to="/faq" className="hover:text-blue-600">FAQ</Link>
          <Link to="/my-booking" className="hover:text-blue-600">My Booking</Link>
          <Link to="/contact-us" className="hover:text-blue-600">Contact Us</Link>
          <Link to="/login" className="hover:text-blue-600">Login</Link>
        </div>

      </div>
    </nav>
  )
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="mx-auto max-w-6xl p-8 min-h-screen">
      <h1 className="text-3xl font-bold text-slate-900">
        {title}
      </h1>

      <p className="mt-2 text-slate-600">
        هذه الصفحة جاهزة لإضافة التصميم والمحتوى.
      </p>
    </main>
  )
}

function getPage(path: string, title: string) {
  if (path === '/') return <Home />
  if (path === '/faq') return <FAQ />
  if (path === '/about-us') return <About />
  if (path === '/cars') return <CarList />
  if (path === '/cars/:id') return <CarDetails />
  if (path === '/my-booking') return <MyBookings />
  if (path === '/forgot-password') return <ForgotPassword />

  return <PlaceholderPage title={title} />
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <div className="flex-1">
        <Routes>
          {pages.map(([path, title]) => (
            <Route
              key={path}
              path={path}
              element={getPage(path, title)}
            />
          ))}
        </Routes>
      </div>

      <Footer />

    </BrowserRouter>
  )
}

export default App
