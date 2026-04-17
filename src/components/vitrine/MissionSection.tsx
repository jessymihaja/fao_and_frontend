import { ShieldCheckIcon, BoltIcon, UsersIcon, ChartBarIcon } from '@heroicons/react/24/outline'

const pillars = [
  {
    icon: ShieldCheckIcon,
    color: 'emerald',
    title: 'Adaptation Climatique',
    desc: "Renforcer la résilience des communautés malgaches face aux effets du changement climatique : sécheresses, cyclones et montée des eaux.",
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=600&q=75&auto=format&fit=crop',
  },
  {
    icon: BoltIcon,
    color: 'cyan',
    title: 'Énergie Propre',
    desc: "Déployer des solutions d'énergie renouvelable — solaire, éolien, hydroélectricité — pour les zones rurales et urbaines.",
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=75&auto=format&fit=crop',
  },
  {
    icon: UsersIcon,
    color: 'violet',
    title: 'Inclusion Sociale',
    desc: "Prioriser les populations vulnérables, les femmes et les jeunes dans la conception et la mise en œuvre des projets GCF.",
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=75&auto=format&fit=crop',
  },
  {
    icon: ChartBarIcon,
    color: 'amber',
    title: 'Suivi & Transparence',
    desc: "Assurer un suivi rigoureux des indicateurs de performance et une transparence totale dans la gestion des fonds climatiques.",
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=75&auto=format&fit=crop',
  },
]

const iconColorMap: Record<string, string> = {
  emerald: 'bg-emerald-100 text-emerald-600 border-emerald-200',
  cyan:    'bg-cyan-100 text-cyan-600 border-cyan-200',
  violet:  'bg-violet-100 text-violet-600 border-violet-200',
  amber:   'bg-amber-100 text-amber-600 border-amber-200',
}

const glowMap: Record<string, string> = {
  emerald: 'hover:shadow-emerald-100',
  cyan:    'hover:shadow-cyan-100',
  violet:  'hover:shadow-violet-100',
  amber:   'hover:shadow-amber-100',
}

export function MissionSection() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ backgroundColor: '#fffffff5' }}>
      <div className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Notre mission</span>
            <h2 className="text-3xl sm:text-4xl font-black mt-3 leading-tight" style={{ color: '#0f172a' }}>
              Coordonner l'accès au<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-500">
                financement climatique
              </span>
            </h2>
            <p className="mt-5 text-base leading-relaxed" style={{ color: '#475569' }}>
              L'AND Madagascar est l'entité gouvernementale mandatée pour coordonner l'accès de Madagascar
              aux ressources du Fonds Vert pour le Climat (GCF). Rattachée au Ministère de l'Environnement,
              elle accompagne les porteurs de projets de la conception à la mise en œuvre.
            </p>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: '#64748b' }}>
              Depuis 2018, l'AND a mobilisé plus de 120 millions USD pour des projets couvrant
              l'énergie, l'agriculture, l'eau et la biodiversité à travers les 22 régions de Madagascar.
            </p>
            <div className="mt-8 flex items-center gap-6">
              {[
                { v: '2018', l: 'Année de création' },
                { v: '47+', l: 'Projets coordonnés' },
                { v: '120M$', l: 'USD mobilisés' },
              ].map(({ v, l }, i) => (
                <div key={l} className="flex items-center gap-6">
                  {i > 0 && <div className="w-px h-10" style={{ backgroundColor: '#e2e8f0' }} />}
                  <div>
                    <p className="text-2xl font-black" style={{ color: '#0f172a' }}>{v}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>{l}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image collage */}
          <div className="relative h-72 lg:h-96">
            <img
              src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80&auto=format&fit=crop"
              alt="Madagascar nature"
              className="absolute inset-0 w-full h-full object-cover rounded-3xl"
              style={{ filter: 'brightness(0.65) saturate(1.3)' }}
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 backdrop-blur rounded-2xl p-4 border" style={{ backgroundColor: 'rgba(255,255,255,0.9)', borderColor: '#e2e8f0' }}>
              <p className="text-sm font-bold" style={{ color: '#0f172a' }}>GCF Madagascar</p>
              <p className="text-xs mt-0.5 text-emerald-600">Autorité Nationale Désignée</p>
            </div>
            <div className="absolute top-5 right-5 backdrop-blur rounded-2xl px-3 py-2 border" style={{ backgroundColor: 'rgba(236,253,245,0.9)', borderColor: '#6ee7b7' }}>
              <p className="text-xs font-bold text-emerald-700">🌿 Accrédité GCF</p>
            </div>
          </div>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map(({ icon: Icon, color, title, desc, image }) => (
            <div
              key={title}
              className={`group relative border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${glowMap[color]}`}
              style={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0' }}
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ filter: 'brightness(0.65) saturate(1.2)' }}
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.5))' }} />
                <div className={`absolute bottom-3 left-4 inline-flex items-center justify-center w-9 h-9 rounded-xl border ${iconColorMap[color]}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-sm mb-2" style={{ color: '#0f172a' }}>{title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: '#64748b' }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}