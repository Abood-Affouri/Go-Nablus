import { NavLink } from 'react-router-dom'
import { CalendarIcon, HeartIcon, LogoutIcon, UserIcon } from './Icons'

const links = [
  { to: '/profile', icon: <UserIcon className="h-5 w-5" />, label: 'Profile' },
  { to: '/favorites', icon: <HeartIcon className="h-5 w-5" />, label: 'My Favorites' },
  { to: '/my-booking', icon: <CalendarIcon className="h-5 w-5" />, label: 'My Bookings' },
  { to: '/login', icon: <LogoutIcon className="h-5 w-5" />, label: 'Logout' },
]

const AccountSidebar = () => {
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
    </aside>
  )
}

export default AccountSidebar
