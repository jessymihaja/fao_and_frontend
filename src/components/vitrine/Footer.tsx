import { Link } from 'react-router-dom'
import { GlobeAltIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline'

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] overflow-hidden" style={{ backgroundColor: '#fffffff5' }}>
      {/* Subtle background image */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&q=50&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover opacity-[0.04]"
          style={{ filter: 'saturate(0.5)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#fffffff5] via-transparent to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/partenair/logo-GCF.png"
                alt="Logo GCF"
                className="w-37 h-25"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              La plateforme nationale de gestion des projets du Fonds Vert pour le Climat à Madagascar.
            </p>
            <div className="flex items-center gap-1.5 mt-4 text-slate-400 text-xs">
              <GlobeAltIcon className="w-3.5 h-3.5 text-emerald-500" />
              Autorité Nationale Désignée — Ministère de l'Environnement
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[#5c5c5cf5] text-xs font-bold uppercase tracking-widest mb-4">Navigation</p>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Accueil' },
                { to: '/about', label: "À propos de l'AND" },
                { to: '/faq', label: 'FAQ' },
                { to: '/contact', label: 'Contact' },
                { to: '/login', label: 'Connexion' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-slate-400 hover:text-emerald-400 text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[#5c5c5cf5] text-xs font-bold uppercase tracking-widest mb-4">Contact</p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <GlobeAltIcon className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                Antananarivo, Madagascar
              </li>
              <li className="flex items-center gap-2">
                <EnvelopeIcon className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                <a href="mailto:contact@and.mg" className="hover:text-emerald-400 transition-colors">
                  contact@and.mg
                </a>
              </li>
              <li className="flex items-center gap-2">
                <PhoneIcon className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                +261 20 XX XXX XX
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.08] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} AND Madagascar — GCF Platform. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/faq" className="text-slate-500 hover:text-slate-400 text-xs transition-colors">FAQ</Link>
            <Link to="/contact" className="text-slate-500 hover:text-slate-400 text-xs transition-colors">Contact</Link>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-500 text-xs">Plateforme opérationnelle</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}