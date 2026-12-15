import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { CarIcon, UserIcon } from './Icons'

const links = [
  { to: '/', label: 'Home' },
  { to: '/cars', label: 'Cars' },
  { to: '/about-us', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact-us', label: 'Contact' },
]

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { user, loading, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    navigate('/')
    await logout()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-[1504px] items-center justify-between px-4 sm:px-8">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
          <CarIcon className="h-6 w-6 text-brand" />
          <span className="text-brand">Go</span>
          <span className="-ml-1 text-navy">Nablus</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'border-b-2 border-brand pb-1 font-semibold text-navy'
                  : 'font-medium text-slate-600 transition-colors hover:text-navy'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {!loading && user && (
            <Link
              to="/profile"
              className="hidden items-center gap-2 font-medium text-navy transition-colors hover:text-brand-dark sm:flex"
            >
              <UserIcon className="h-5 w-5" />
              My Account
            </Link>
          )}

          {!loading &&
            (user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-navy px-4 py-2.5 font-medium text-navy transition-colors hover:bg-navy hover:text-white sm:px-6"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="rounded-full bg-brand px-4 py-2.5 font-medium text-white shadow-sm transition-colors hover:bg-brand-dark sm:px-6"
              >
                Login
              </Link>
            ))}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="text-2xl text-navy md:hidden"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="flex flex-col border-t border-gray-200 px-4 pb-4 md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? 'py-3 font-semibold text-brand'
                  : 'py-3 font-medium text-slate-600'
              }
            >
              {link.label}
            </NavLink>
          ))}

          {user && (
            <NavLink
              to="/profile"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? 'border-t border-gray-100 py-3 font-semibold text-brand'
                  : 'border-t border-gray-100 py-3 font-medium text-slate-600'
              }
            >
              My Account
            </NavLink>
          )}
        </nav>
      )}
    </header>
  )
}

export default Header
