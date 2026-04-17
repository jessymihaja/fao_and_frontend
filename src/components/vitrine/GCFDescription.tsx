const GCF_PROJECTS = [
  {
    src: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&q=80',
    label: 'Énergie solaire',
    tag: 'Énergie',
    tagColor: '#10b981',
  },
  {
    src: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80',
    label: 'Agriculture résiliente',
    tag: 'Agriculture',
    tagColor: '#06b6d4',
  },
  {
    src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&q=80',
    label: "Accès à l'eau potable",
    tag: 'Eau',
    tagColor: '#3b82f6',
  },
  {
    src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=80',
    label: 'Forêts protégées',
    tag: 'Forêt',
    tagColor: '#8b5cf6',
  },
]

export function GCFDescription() {
  return (
    <section id="gcf" style={{ backgroundColor: '#fffffff5' }}>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT — 2×2 project image cards */}
          <div className="grid grid-cols-2 gap-3">
            {GCF_PROJECTS.map((project) => (
              <div
                key={project.label}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] group"
              >
                <img
                  src={project.src}
                  alt={project.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span
                  className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: project.tagColor + 'cc' }}
                >
                  {project.tag}
                </span>
                <p className="absolute bottom-3 left-3 right-3 text-white text-xs font-semibold leading-tight">
                  {project.label}
                </p>
              </div>
            ))}
          </div>

          {/* RIGHT — description */}
          <div>
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-8 h-px bg-emerald-500" />
              <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">
                Green Climate Fund
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-black leading-tight mb-6" style={{ color: '#0f172a' }}>
              Financer la{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-500">
                résilience climatique
              </span>{' '}
              à Madagascar
            </h2>

            <p className="text-base leading-relaxed mb-4" style={{ color: '#334155' }}>
              Le <strong style={{ color: '#0f172a', fontWeight: 600 }}>Green Climate Fund (GCF)</strong> est
              le principal mécanisme financier international dédié à l'action climatique dans les pays en
              développement. À Madagascar, il soutient des projets couvrant l'énergie renouvelable, l'agriculture
              résiliente, la gestion durable des forêts et l'accès à l'eau potable.
            </p>
            <p className="text-sm leading-relaxed mb-8" style={{ color: '#64748b' }}>
              En partenariat avec les autorités malgaches et les entités accréditées, le GCF mobilise des
              ressources pour protéger les communautés vulnérables face aux aléas climatiques, tout en
              stimulant un développement bas-carbone à l'échelle nationale.
            </p>

            <a
              href="https://www.greenclimate.fund"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors group"
              style={{ color: '#059669' }}
            >
              En savoir plus sur le GCF
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}