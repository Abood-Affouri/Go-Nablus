import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { CalendarIcon, HeartIcon, LogoutIcon, UserIcon } from './Icons'

const links = [
  { to: '/profile', icon: <UserIcon className="h-5 w-5" />, label: 'Profile' },
  {
    to: '/favorites',
    icon: <HeartIcon className="h-5 w-5" />,
    label: 'My Favorites',
  },
  {
    to: '/my-booking',
    icon: <CalendarIcon className="h-5 w-5" />,
    label: 'My Bookings',
  },
]

const AccountSidebar = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <aside className="h-fit space-y-2 rounded-2xl bg-white p-5 shadow-sm">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-4 rounded-xl bg-orange-200 px-5 py-4 text-lg font-semibold text-amber-900'
              : 'flex items-center gap-4 rounded-xl px-5 py-4 text-lg hover:bg-stone-100'
          }
        >
          {link.icon}
          {link.label}
        </NavLink>
      ))}

      <button
        type="button"
        onClick={handleLogout}
        className="flex w-full items-center gap-4 rounded-xl px-5 py-4 text-lg hover:bg-stone-100"
      >
        <LogoutIcon className="h-5 w-5" />
        Logout
      </button>
    </aside>
  )
}

export default AccountSidebar
