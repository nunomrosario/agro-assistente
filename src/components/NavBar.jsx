import { NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Início', emoji: '🏠' },
  { to: '/calendario', label: 'Calendário', emoji: '📅' },
  { to: '/diario', label: 'Diário', emoji: '📖' },
  { to: '/talhoes', label: 'Talhões', emoji: '🗺' },
  { to: '/legumes', label: 'Legumes', emoji: '🌱' },
]

export default function NavBar() {
  return (
    <nav className="bg-white border-t border-gray-200 sticky bottom-0 z-40">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-2">
        {LINKS.map(({ to, label, emoji }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-4 py-1 rounded-xl transition-colors ${
                isActive
                  ? 'text-green-700'
                  : 'text-gray-400 hover:text-gray-600'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`text-2xl transition-transform ${isActive ? 'scale-110' : ''}`}>
                  {emoji}
                </span>
                <span className={`text-xs font-medium ${isActive ? 'text-green-700' : ''}`}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
