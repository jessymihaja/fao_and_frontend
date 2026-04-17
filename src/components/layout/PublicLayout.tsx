import { Outlet, Link, NavLink } from 'react-router-dom'

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="border-b border-white/[0.06] px-6 py-4 flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-white">
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-sm font-bold">G</span>
          GCF Platform
        </Link>
        <div className="flex items-center gap-4 ml-4">
          {[['/', 'Accueil'], ['/about', 'AND'], ['/faq', 'FAQ'], ['/contact', 'Contact']].map(([to, label]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => `text-sm transition-colors ${isActive ? 'text-blue-400' : 'text-slate-400 hover:text-slate-200'}`}>
              {label}
            </NavLink>
          ))}
        </div>
        <div className="ml-auto">
          <Link to="/login" className="px-4 py-1.5 text-sm bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors">Connexion</Link>
        </div>
      </nav>
      <main className="max-w-5xl mx-auto px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}
