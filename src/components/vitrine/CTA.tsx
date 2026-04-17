import { Link } from 'react-router-dom'
import { ArrowRightIcon, EnvelopeIcon } from '@heroicons/react/24/outline'

export function CTA() {
  return (
    <section className="relative py-32 overflow-hidden" style={{ backgroundColor: '#0a1a12' }}>

      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1600&q=80&auto=format&fit=crop"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: 'brightness(0.22) saturate(1.4)' }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(135deg, rgba(5,46,22,0.85) 0%, rgba(6,30,30,0.5) 50%, rgba(5,10,30,0.85) 100%)',
      }} />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to top, #040e08 0%, transparent 40%, rgba(4,14,8,0.67) 100%)',
      }} />

      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.12) 0%, transparent 70%)' }} />

      <div className="relative max-w-4xl mx-auto px-6 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 mb-5"
          style={{
            background: 'rgba(16,185,129,0.15)',
            border: '1px solid rgba(16,185,129,0.35)',
          }}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
            Rejoignez-nous
          </span>
        </div>

        {/* Title */}
        <h2 className="text-3xl sm:text-5xl font-black mt-3 leading-tight" style={{ color: '#f0fdf4' }}>
          Prêt à financer un avenir<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            durable pour Madagascar ?
          </span>
        </h2>

        {/* Subtitle */}
        <p className="mt-6 text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: '#94a3b8' }}>
          Accédez à la plateforme GCF Madagascar pour soumettre vos projets, suivre les financements
          et contribuer à la résilience climatique du pays.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Link
            to="/login"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-emerald-600/30 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
          >
            Accéder à la plateforme
            <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold transition-all backdrop-blur-sm border border-white/20 hover:border-white/30 hover:bg-white/[0.06]"
            style={{ color: '#cbd5e1' }}
          >
            <EnvelopeIcon className="w-4 h-4" />
            Nous contacter
          </Link>
        </div>

        {/* Trust badges */}
        <div className="mt-14 flex flex-wrap justify-center gap-8 text-xs" style={{ color: '#64748b' }}>
          {['Accrédité GCF', 'Données sécurisées', 'Support dédié', 'Mise à jour en temps réel'].map(item => (
            <div key={item} className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}