import { NavLink } from 'react-router-dom'
import { Home, Film, Image, Settings, Folder } from 'lucide-react'
import { motion } from 'framer-motion'

const navItems = [
  { to: '/', icon: Home, label: '首页' },
  { to: '/movies', icon: Film, label: '电影' },
  { to: '/photos', icon: Image, label: '图片' },
]

const bottomItems = [
  { to: '/library', icon: Folder, label: '资料库' },
  { to: '/settings', icon: Settings, label: '设置' },
]

export default function Sidebar() {
  return (
    <aside
      className="fixed left-0 top-0 h-full flex flex-col z-40"
      style={{
        width: '220px',
        background: 'rgba(10,10,10,0.96)',
        borderRight: '1px solid var(--border)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Logo */}
      <div className="px-6 py-7 flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: 'var(--accent)' }}
        >
          <Film size={15} color="#0a0a0a" />
        </div>
        <span className="font-semibold text-sm tracking-wide" style={{ color: 'var(--text-primary)' }}>
          MediaVault
        </span>
      </div>

      {/* Nav label */}
      <div className="px-5 mb-2">
        <span className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--text-muted)', fontSize: '10px' }}>
          导航
        </span>
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'}>
            {({ isActive }) => (
              <motion.div
                whileHover={{ x: 2 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer"
                style={{
                  background: isActive ? 'var(--accent-dim)' : 'transparent',
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                  fontWeight: isActive ? 500 : 400,
                }}
              >
                <Icon size={16} />
                <span>{label}</span>
                {isActive && (
                  <div
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ background: 'var(--accent)' }}
                  />
                )}
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div
        className="px-3 pb-6 space-y-0.5"
        style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}
      >
        {bottomItems.map(({ to, icon: Icon, label }) => (
          <div
            key={to}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <Icon size={16} />
            <span>{label}</span>
          </div>
        ))}

        {/* Version badge */}
        <div className="px-3 pt-4">
          <span className="text-xs" style={{ color: 'var(--text-muted)', fontSize: '10px' }}>
            MediaVault v0.1 · Demo
          </span>
        </div>
      </div>
    </aside>
  )
}
