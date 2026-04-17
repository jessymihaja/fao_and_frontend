import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useHeroStats } from '@/hooks/useHeroStats'
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'



const slides = [
  {
    id: 0,
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1600&q=80&auto=format&fit=crop',
    accent: 'Financement Climatique',
    accentColor: 'text-emerald-400',
    accentBorder: 'border-emerald-500/20 bg-emerald-500/10',
    title: 'Transformer Madagascar par un Financement Vert',
    sub: "La plateforme nationale de gestion des projets GCF pour un avenir durable et résilient face aux changements climatiques.",
    cta: 'Découvrir les projets',
    ctaColor: 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30 hover:shadow-emerald-500/40',
    pattern: 'radial-gradient(ellipse 80% 60% at 60% 40%, rgb(16, 185, 129) 0%, transparent 70%)',
  },
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1600&q=80&auto=format&fit=crop',
    accent: 'Adaptation & Résilience',
    accentColor: 'text-cyan-400',
    accentBorder: 'border-cyan-500/20 bg-cyan-500/10',
    title: 'Protéger les Communautés Face aux Aléas Climatiques',
    sub: "Des projets d'adaptation dans 22 régions pour renforcer la résilience des populations les plus vulnérables de Madagascar.",
    cta: 'Voir la carte',
    ctaColor: 'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-600/30 hover:shadow-cyan-500/40',
    pattern: 'radial-gradient(ellipse 80% 60% at 40% 60%, rgba(6,182,212,0.15) 0%, transparent 70%)',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1600&q=80&auto=format&fit=crop',
    accent: 'Innovation & Impact',
    accentColor: 'text-violet-400',
    accentBorder: 'border-violet-500/20 bg-violet-500/10',
    title: "Énergie Propre pour 2 Millions de Malgaches",
    sub: "Solaire, éolien, hydroélectricité — des solutions énergétiques durables pour les zones rurales et urbaines de Madagascar.",
    cta: 'En savoir plus',
    ctaColor: 'bg-violet-600 hover:bg-violet-500 shadow-violet-600/30 hover:shadow-violet-500/40',
    pattern: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(139,92,246,0.15) 0%, transparent 70%)',
  },
]

function CircleStat({ value, label, percent, color, delay }: {
  value: string; label: string; percent: number; color: string; delay: string
}) {
  const r = 42
  const circ = 2 * Math.PI * r
  const dash = (Math.min(Math.max(percent, 0), 100) / 100) * circ

  return (
    <div className="flex flex-col items-center gap-3"
      style={{ animation: `fadeSlideUp 0.7s ease ${delay} both` }}>
      <div className="relative w-28 h-28 flex items-center justify-center">
        <svg width="112" height="112" viewBox="0 0 112 112" className="-rotate-90">
          <circle cx="56" cy="56" r={r} fill="none"
            stroke='rgba(255,255,255,0.15)' strokeWidth="6" />
          <circle cx="56" cy="56" r={r} fill="none"
            stroke={color} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            style={{ transition: 'stroke-dasharray 1s ease, stroke 0.4s ease' }} />
        </svg>
        <span className="absolute text-lg font-black tracking-tight text-white">
          {value}
        </span>
      </div>
      <span className="text-[11px] font-semibold uppercase tracking-widest text-center leading-tight"
        style={{ color: 'rgba(255,255,255,0.75)' }}>
        {label}
      </span>
    </div>
  )
}

export function HeroSlider() {
const [heroSlide, setHeroSlide] = useState(0)
const { stats: statsData, loading: statsLoading } = useHeroStats()

  useEffect(() => {
    const t = setInterval(() => setHeroSlide((heroSlide + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [heroSlide, setHeroSlide])

  const slide = slides[heroSlide]

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Backgrounds */}
      {slides.map((s, i) => (
        <div key={s.id}
          className={`absolute inset-0 transition-opacity duration-1500 ${i === heroSlide ? 'opacity-100' : 'opacity-0'}`}>
          <img src={s.image} alt="" className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: 'brightness(1) saturate(1.3)' }} />
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/70 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        </div>
      ))}

      {/* Color accent */}
      <div className="absolute inset-0 transition-all duration-1000 pointer-events-none"
        style={{ background: slide.pattern }} />

      {/* Grid texture */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)',
        backgroundSize: '60px 60px',
        opacity: 0.025,
      }} />

      {/* Orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

      {/* ── Main layout ── */}
      <div className="relative w-full flex items-center justify-between pt-32 pb-20 px-8 gap-10">

        {/* LEFT — Slide content */}
        <div className="flex-1 max-w-2xl">
          <div className={`inline-flex items-center gap-2 border ${slide.accentBorder} ${slide.accentColor} px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 transition-all duration-700`}>
            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${slide.accentColor.replace('text-', 'bg-')}`} />
            {slide.accent}
          </div>

          <h1 key={`title-${heroSlide}`}
            className="text-4xl sm:text-5xl lg:text-[2.6rem] font-black leading-[1.1] tracking-tight mb-6 text-white"
            style={{ animation: 'fadeSlideUp 0.7s ease forwards' }}>
            {slide.title}
          </h1>

          <p key={`sub-${heroSlide}`}
            className="text-lg leading-relaxed mb-10 text-slate-300"
            style={{ animation: 'fadeSlideUp 0.7s ease 0.15s both' }}>
            {slide.sub}
          </p>

          <div className="flex flex-wrap gap-4" style={{ animation: 'fadeSlideUp 0.7s ease 0.25s both' }}>
            <Link to="/login"
              className={`group inline-flex items-center gap-2 px-7 py-3.5 ${slide.ctaColor} text-white font-bold rounded-2xl transition-all shadow-xl hover:-translate-y-0.5`}>
              {slide.cta}
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#stats"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-semibold transition-all backdrop-blur-sm border border-white/20 hover:border-white/30 text-slate-200 hover:text-white hover:bg-white/[0.06]">
              Voir les chiffres
            </a>
          </div>
        </div>

        {/* RIGHT — Stats circles */}
        <div className="hidden lg:flex flex-col items-center gap-1 flex-shrink-0">
          <div className="w-px h-8 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />

          {statsLoading ? (
            [0, 1, 2].map(i => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-28 h-28 rounded-full bg-slate-800/40 animate-pulse" />
                {i < 2 && <div className="w-px h-10 my-2 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }} />}
              </div>
            ))
          ) : (
            statsData.map((s, i) => (
              <div key={s.id} className="flex flex-col items-center">
                <CircleStat
                  value={s.value}
                  label={s.label}
                  percent={s.percent}
                  color={s.color}
                  delay={s.delay}
                />
                {i < statsData.length - 1 && (
                  <div className="w-px h-10 my-2 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.15)' }} />
                )}
              </div>
            ))
          )}

          <div className="w-px h-8 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
          <div className="mt-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-sm"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] font-bold uppercase tracking-widest"
              style={{ color: 'rgba(255,255,255,0.6)' }}>
              Live
            </span>
          </div>
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="absolute left-8 bottom-20 hidden xl:flex flex-row gap-3">
        {slides.map((s, i) => (
          <button key={i} onClick={() => setHeroSlide(i)}
            className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
              i === heroSlide ? 'border-emerald-400 scale-110' : 'border-white/10 opacity-50 hover:opacity-80'
            }`}>
            <img src={s.image} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
        <button onClick={() => setHeroSlide((heroSlide - 1 + slides.length) % slides.length)}
          className="w-8 h-8 rounded-full border border-white/20 text-slate-300 hover:text-white hover:border-white/40 flex items-center justify-center transition-all backdrop-blur-sm">
          <ChevronLeftIcon className="w-4 h-4" />
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setHeroSlide(i)}
              className={`transition-all rounded-full ${
                i === heroSlide
                  ? 'w-6 h-2 bg-emerald-400'
                  : 'w-2 h-2 bg-slate-500 hover:bg-slate-300'
              }`} />
          ))}
        </div>
        <button onClick={() => setHeroSlide((heroSlide + 1) % slides.length)}
          className="w-8 h-8 rounded-full border border-white/20 text-slate-300 hover:text-white hover:border-white/40 flex items-center justify-center transition-all backdrop-blur-sm">
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .duration-1500 { transition-duration: 1500ms; }
      `}</style>
    </section>
  )
}