import { Navbar } from '@/components/vitrine/Navbar'
import { HeroSlider } from '@/components/vitrine/HeroSlider'
import { GCFDescription } from '@/components/vitrine/GCFDescription'
import { MissionSection } from '@/components/vitrine/MissionSection'
import { MapMadagascar } from '@/components/vitrine/MapMadagascar'
import { Partners } from '@/components/vitrine/Partners'
import { CTA } from '@/components/vitrine/CTA'
import { Chatbot } from '@/components/vitrine/Chatbot'
import { Footer } from '@/components/vitrine/Footer'
import { useLocation } from 'react-router-dom'

// About section shown when route is /about
function AboutSection() {
  const mandats = [
    "Émettre des Lettres de Non-Objection (LNO) pour les projets GCF",
    "Coordonner la stratégie climatique nationale",
    "Accompagner les porteurs de projets en accréditation",
    "Assurer le suivi et la conformité des projets financés",
    "Représenter Madagascar lors des réunions du GCF",
  ]

  const timeline = [
    { year: '2010', event: "Création du GCF lors de la COP16 à Cancún" },
    { year: '2015', event: "Accord de Paris — Madagascar s'engage" },
    { year: '2018', event: "Accréditation officielle de l'AND Madagascar" },
    { year: '2020', event: "Premier grand projet GCF approuvé (28M USD)" },
    { year: '2024', event: "47 projets actifs, 120M USD mobilisés" },
  ]

  const kpis = [
    { v: '2018', l: 'Année de création', icon: '🏛️' },
    { v: '47+',  l: 'Projets coordonnés', icon: '🌱' },
    { v: '120M$', l: 'USD mobilisés', icon: '💰' },
    { v: '22',   l: 'Régions couvertes', icon: '🗺️' },
  ]

  return (
    <section className="relative bg-white overflow-hidden">

      {/* ── Hero band ── */}
      <div className="relative pt-32 pb-24 px-6"
        style={{ background: 'linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)' }}>
        {/* ambient glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-emerald-400/[0.10] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-24 right-0 w-72 h-72 bg-cyan-400/[0.08] rounded-full blur-3xl pointer-events-none" />

        {/* fine dot grid */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }} />

        <div className="relative max-w-4xl mx-auto text-center">
          {/* pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-[0.18em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Autorité Nationale Désignée
          </div>

          <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-slate-900 leading-[1.05] mb-6">
            AND
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)' }}>
              {' '}Madagascar
            </span>
          </h1>

          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Point focal national du Fonds Vert pour le Climat, mandatée par le gouvernement malgache
            pour coordonner l'accès aux financements climatiques internationaux.
          </p>
        </div>
      </div>

      {/* ── KPI strip ── */}
      <div className="relative border-y border-slate-100"
        style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)' }}>
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100">
          {kpis.map(({ v, l, icon }) => (
            <div key={l} className="flex flex-col items-center gap-1.5 py-10 px-4">
              <span className="text-2xl mb-1">{icon}</span>
              <p className="text-4xl font-black text-slate-900 tracking-tight">{v}</p>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 text-center">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="relative max-w-5xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Mandat card */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-100 p-8 bg-white shadow-sm shadow-slate-100">
          {/* top accent line */}
          <div className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full"
            style={{ background: 'linear-gradient(90deg, transparent, #10b981, transparent)' }} />

          <div className="flex items-center gap-3 mb-7">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-emerald-50 border border-emerald-100">
              <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-base font-black text-slate-800 uppercase tracking-wider">Notre mandat</h2>
          </div>

          <ul className="space-y-4">
            {mandats.map((item, i) => (
              <li key={i} className="flex items-start gap-3 group">
                <span className="mt-[3px] flex-shrink-0 w-5 h-5 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-[10px] font-black flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-sm text-slate-500 leading-relaxed group-hover:text-slate-700 transition-colors">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Timeline card */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-100 p-8 bg-white shadow-sm shadow-slate-100">
          <div className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full"
            style={{ background: 'linear-gradient(90deg, transparent, #06b6d4, transparent)' }} />

          <div className="flex items-center gap-3 mb-7">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-cyan-50 border border-cyan-100">
              <svg className="w-4 h-4 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-base font-black text-slate-800 uppercase tracking-wider">Notre histoire</h2>
          </div>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-px"
              style={{ background: 'linear-gradient(180deg, #06b6d4, rgba(6,182,212,0.1))' }} />

            <div className="space-y-6">
              {timeline.map(({ year, event }, i) => (
                <div key={year} className="flex items-start gap-4 pl-1">
                  <div className={`relative z-10 flex-shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all
                    ${i === timeline.length - 1
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-cyan-100 bg-white'
                    }`}>
                    {i === timeline.length - 1
                      ? <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      : <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
                    }
                  </div>
                  <div className="pt-1.5">
                    <span className="text-xs font-black text-cyan-600 tracking-widest">{year}</span>
                    <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom decorative divider ── */}
      <div className="h-px max-w-5xl mx-auto mx-6 bg-slate-100" />
    </section>
  )
}

export function LandingPage() {
  const location = useLocation()
  const isAbout = location.pathname === '/about'

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      {isAbout ? (
        <>
          <div className="pt-16" />
          <AboutSection />
          <Partners />
          <CTA />
        </>
      ) : (
        <>
          <HeroSlider />
          <GCFDescription />
          <MissionSection />
          <MapMadagascar />
          <Partners />
          <CTA />
        </>
      )}
      <Chatbot />
      <Footer />
    </div>
  )
}