import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useStore } from '../../store/useStore'

const tabs = [
  {
    to: '/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    label: 'Ma plante',
  },
  {
    to: '/journal',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    label: 'Écrire',
  },
  {
    to: '/entries',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    label: 'Carnet',
  },
  {
    to: '/garden',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    label: 'Jardin',
    social: true,
  },
  {
    to: '/profile',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
    label: 'Profil',
  },
]

export function Navigation() {
  const { pendingInviteCount } = useStore()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40">
      <div
        className="bg-white/90 backdrop-blur-md border-t border-stone-100"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 8px)' }}
      >
        <div className="flex items-stretch justify-around max-w-md mx-auto">
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-2 px-4 flex-1 relative transition-colors duration-150 ${
                  isActive ? '' : 'text-stone-400'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    style={{
                      color: isActive
                        ? tab.social
                          ? '#7C5CBF'
                          : '#4CAF82'
                        : undefined,
                    }}
                  >
                    {tab.icon}
                  </span>

                  {isActive && (
                    <motion.div
                      layoutId="nav-dot"
                      className="absolute top-1 w-1 h-1 rounded-full"
                      style={{
                        backgroundColor: tab.social ? '#7C5CBF' : '#4CAF82',
                      }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}

                  <span
                    className="text-xs font-nunito font-semibold"
                    style={{
                      color: isActive
                        ? tab.social
                          ? '#7C5CBF'
                          : '#4CAF82'
                        : undefined,
                    }}
                  >
                    {tab.label}
                  </span>

                  {/* pending badge */}
                  {tab.social && pendingInviteCount > 0 && (
                    <span className="absolute top-1 right-3 w-4 h-4 rounded-full bg-coral text-white text-xs flex items-center justify-center font-bold">
                      {pendingInviteCount}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
