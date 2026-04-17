import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Bars3Icon, XMarkIcon, GlobeAltIcon } from '@heroicons/react/24/outline'
import { Disclosure } from '@headlessui/react'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/about', label: 'AND' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Disclosure
      as="nav"
      className={`fixed top-0 left-0 right-0 z-[999] bg-white border-b border-gray-200 transition-all duration-500 ${
        scrolled ? 'shadow-2xl shadow-black/10' : ''
      }`}
    >
      {({ open }) => (
        <>
          {/* ── Desktop layout ── */}
          <div className="hidden md:grid grid-cols-3 items-center w-full px-6 lg:px-10 py-3">

            {/* COL 1 — Logo gauche */}
            <div className="flex justify-start">
              <Link to="/" className="flex flex-col items-center gap-1 group shrink-0">
                <img
                  src="/logoMEDD.png"
                  alt="GCF Platform Logo"
                  className="w-16 h-16 lg:w-20 lg:h-20 rounded-full shadow-lg shadow-emerald-500/30 group-hover:shadow-emerald-500/50 transition-all object-cover"
                />
                <div className="text-center">
                  <p className="text-gray-500 font-bold text-[9px] lg:text-[10px] leading-tight tracking-tight">SECRETAIRE GENERALE</p>
                  <p className="text-gray-500 font-bold text-[9px] lg:text-[10px] leading-tight tracking-tight">--------------------</p>
                  <p className="text-gray-500 font-bold text-[9px] lg:text-[10px] leading-tight tracking-tight">BUREAU NATIONAL DES CHANGEMENTS</p>
                  <p className="text-gray-500 font-bold text-[9px] lg:text-[10px] leading-tight tracking-tight">CLIMATIQUES ET DE LA REDD+</p>
                  <p className="text-gray-500 font-bold text-[9px] lg:text-[10px] leading-tight tracking-tight">--------------------</p>
                </div>
              </Link>
            </div>

            {/* COL 2 — Titre parfaitement centré */}
            <div className="flex items-center justify-center">
              <p className="text-gray-700 text-base lg:text-lg xl:text-xl font-medium tracking-wide flex items-center gap-2 text-center">
                <GlobeAltIcon className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                Plateforme de Gestion des Financements Climatiques
              </p>
            </div>

            {/* COL 3 — Nav links à droite */}
            <div className="flex items-center justify-end gap-1">
              {links.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`px-3 lg:px-4 py-1.5 rounded-lg text-sm lg:text-base font-medium transition-all whitespace-nowrap ${
                    location.pathname === to
                      ? 'text-emerald-500 bg-emerald-50 border border-emerald-200'
                      : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>

          </div>

          {/* ── Mobile layout ── */}
          <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src="/logoMEDD.png"
                alt="GCF Platform Logo"
                className="w-10 h-10 rounded-full shadow-lg shadow-emerald-500/30 object-cover"
              />
              <div>
                <p className="text-gray-500 font-bold text-[8px] leading-tight tracking-tight">BUREAU NATIONAL DES</p>
                <p className="text-gray-500 font-bold text-[8px] leading-tight tracking-tight">CHANGEMENTS CLIMATIQUES</p>
              </div>
            </Link>

            {/* Mobile right: burger only */}
            <div className="flex items-center gap-2">
              <Disclosure.Button className="p-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100">
                {open ? <XMarkIcon className="w-5 h-5" /> : <Bars3Icon className="w-5 h-5" />}
              </Disclosure.Button>
            </div>
          </div>

          {/* Mobile panel */}
          <Disclosure.Panel className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-1">
            {/* Title on mobile */}
            <p className="text-gray-600 text-xs font-medium flex items-center gap-1.5 mb-3 pb-3 border-b border-gray-200">
              <GlobeAltIcon className="w-3.5 h-3.5 text-emerald-400" />
              Plateforme de Gestion des Financements Climatiques
            </p>

            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`block px-4 py-3 rounded-xl text-sm transition-all ${
                  location.pathname === to
                    ? 'text-emerald-500 bg-emerald-50'
                    : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                {label}
              </Link>
            ))}
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  )
}