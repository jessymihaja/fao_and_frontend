const partners = [
  {
    name: '',
    abbr: 'Saina',
    desc: '',
    logo: '/partenair/Saina.png',
    glow: 'hover:shadow-indigo-100',
  },
  {
    name: '',
    abbr: 'GCF',
    desc: '',
    logo: '/partenair/logo-GCF.png',
    glow: 'hover:shadow-emerald-100',
  },
  {
    name: '',
    abbr: 'fao-un',
    desc: '',
    logo: '/partenair/logo-FAO.png',
    glow: 'hover:shadow-blue-100',
  },
  {
    name: '',
    abbr: 'fao-project',
    desc: '',
    logo: '/partenair/FAO.png',
    glow: 'hover:shadow-sky-100',
  },
]

export function Partners() {
  return (
    <section className="relative py-20 overflow-hidden" style={{ backgroundColor: '#fffffff5' }}>
      {/* Top/bottom borders */}
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right, transparent, #e2e8f0, transparent)' }} />
      <div className="absolute bottom-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right, transparent, #e2e8f0, transparent)' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Partenaires</span>
          <h2 className="text-2xl sm:text-3xl font-black mt-2" style={{ color: '#0f172a' }}>
            Nos partenaires stratégiques
          </h2>
          <p className="mt-3 text-sm max-w-lg mx-auto" style={{ color: '#64748b' }}>
            Une coalition d'acteurs internationaux engagés pour le financement climatique à Madagascar.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center">
          {partners.map(({ name, abbr, desc, logo, glow }, index) => (
            <div key={abbr} className="flex items-center">
              <div
                className={`group flex flex-col items-center text-center px-8 py-4 transition-all duration-300 hover:-translate-y-1 ${glow}`}
              >
                <img
                  src={logo}
                  alt={name}
                  className="w-40 h-40 object-contain"
                />
                <p className="text-xs font-semibold leading-tight mt-3" style={{ color: '#334155' }}>{name}</p>
                <p className="text-[10px]" style={{ color: '#94a3b8' }}>{desc}</p>
              </div>

              {index < partners.length - 1 && (
                <div className="self-stretch w-px mx-1" style={{ backgroundColor: '#e2e8f0' }} />
              )}
            </div>
          ))}
        </div>

        <p className="text-center text-xs mt-10" style={{ color: '#94a3b8' }}>
          Et plus de 15 autres organisations partenaires à travers le monde
        </p>
      </div>
    </section>
  )
}