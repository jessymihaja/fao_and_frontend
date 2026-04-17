import { NavLink } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import clsx from 'clsx'

const nav = [
  { section: 'Public', items: [
     //hero stats crud
    { to: '/hero-stats', icon: '⭐', label: 'Hero Stats', roles: ['admin', 'project_manager'] },
    { to: '/regions', icon: '🗺️', label: 'Régions', roles: ['admin'] },
   
  ]},
]

export function Sidebar() {
  const { user, logout } = useAuthStore()
  //const initials = user?.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() ?? 'U'

  return (
    <aside className="fixed top-0 left-0 bottom-0 w-[220px] bg-slate-900 border-r border-white/[0.06] flex flex-col z-40 overflow-y-auto">
      {/* Brand */}
      <div className="p-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">G</div>
          <div>
            <p className="text-sm font-semibold text-slate-100 leading-none">GCF Platform</p>
            <p className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-wider">AND Madagascar</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 space-y-4">
        {nav.map(({ section, items }) => {
          const visible = items.filter(i => !i.roles || i.roles.includes(user?.role ?? ''))
          if (!visible.length) return null
          return (
            <div key={section}>
              <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest px-2 mb-1">{section}</p>
              {visible.map(({ to, icon, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) => clsx(
                    'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[12.5px] transition-all mb-0.5',
                    isActive ? 'bg-blue-600/20 text-blue-300' : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                  )}
                >
                  <span className="text-sm">{icon}</span>
                  {label}
                </NavLink>
              ))}
            </div>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/[0.06]">
        <div className="flex items-center gap-2.5 p-2 rounded-lg bg-white/[0.03]">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-500 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">{/*initials*/}</div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-slate-200 truncate">{user?.name}</p>
            <p className="text-[10px] text-slate-500 truncate">{user?.role_label}</p>
          </div>
          <button onClick={logout} className="text-slate-600 hover:text-slate-400 text-xs" title="Déconnexion">⏻</button>
        </div>
      </div>
    </aside>
  )
}
