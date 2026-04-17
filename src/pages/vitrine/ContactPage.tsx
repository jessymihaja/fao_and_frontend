import { useState } from 'react'
import { Navbar } from '@/components/vitrine/Navbar'
import { Footer } from '@/components/vitrine/Footer'
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  PaperAirplaneIcon,
  CheckCircleIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/react/24/outline'

const contactInfo = [
  {
    icon: MapPinIcon,
    label: 'Adresse',
    value: 'Antananarivo, Madagascar',
    sub: "Ministère de l'Environnement",
    accent: 'emerald',
  },
  {
    icon: EnvelopeIcon,
    label: 'Email',
    value: 'contact@and.mg',
    sub: 'Réponse sous 48h ouvrées',
    accent: 'cyan',
    href: 'mailto:contact@and.mg',
  },
  {
    icon: PhoneIcon,
    label: 'Téléphone',
    value: '+261 20 XX XXX XX',
    sub: 'Lun–Ven, 8h–17h',
    accent: 'violet',
    href: 'tel:+26120XXXXXXX',
  },
  {
    icon: ClockIcon,
    label: 'Horaires',
    value: 'Lundi – Vendredi',
    sub: '08h00 – 17h00 (EAT)',
    accent: 'amber',
  },
]

const subjects = [
  "Soumission d'un projet GCF",
  'Accréditation auprès du GCF',
  "Suivi d'un projet existant",
  "Demande d'information générale",
  'Partenariat institutionnel',
  'Autre',
]

const responseTimes = [
  { type: 'Questions générales', time: '48h ouvrées', dot: 'bg-emerald-500' },
  { type: 'Soumission de projet', time: '5 jours ouvrés', dot: 'bg-amber-500' },
  { type: 'Urgences', time: '24h ouvrées', dot: 'bg-cyan-500' },
]

// ── Light-mode accent map ──────────────────────────────────────────────────
const accentMap: Record<string, { ring: string; icon: string; badge: string; bar: string }> = {
  emerald: {
    ring: 'ring-emerald-200',
    icon: 'text-emerald-600',
    badge: 'bg-emerald-50 border-emerald-200 text-emerald-600',
    bar: 'bg-emerald-500',
  },
  cyan: {
    ring: 'ring-cyan-200',
    icon: 'text-cyan-600',
    badge: 'bg-cyan-50 border-cyan-200 text-cyan-600',
    bar: 'bg-cyan-500',
  },
  violet: {
    ring: 'ring-violet-200',
    icon: 'text-violet-600',
    badge: 'bg-violet-50 border-violet-200 text-violet-600',
    bar: 'bg-violet-500',
  },
  amber: {
    ring: 'ring-amber-200',
    icon: 'text-amber-600',
    badge: 'bg-amber-50 border-amber-200 text-amber-600',
    bar: 'bg-amber-500',
  },
}

// ── Light-mode field style ─────────────────────────────────────────────────
const fieldClass =
  'w-full bg-white border border-gray-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none transition-all duration-200'

export function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', organization: '', subject: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* ambient blobs — lighter tints */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 left-1/4 w-[600px] h-[600px] bg-emerald-100/60 rounded-full blur-[120px]" />
          <div className="absolute top-32 right-1/4 w-[400px] h-[400px] bg-cyan-100/50 rounded-full blur-[100px]" />
          {/* subtle dot grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'radial-gradient(circle, #64748b 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          {/* pill badge */}
          <div className="inline-flex items-center gap-2 border border-emerald-300 bg-emerald-50 px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-emerald-700 text-xs font-bold uppercase tracking-widest">Contact</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-gray-900 leading-[1.05] tracking-tight">
            Contactez l'AND
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-500">
              Madagascar
            </span>
          </h1>
          <p className="text-gray-500 mt-6 text-lg max-w-xl mx-auto leading-relaxed">
            Notre équipe répond à toutes vos questions sur les projets GCF,
            l'accréditation et les opportunités de financement climatique.
          </p>
        </div>
      </section>

      {/* ── Info cards ── */}
      <section className="max-w-7xl mx-auto px-6 pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map(({ icon: Icon, label, value, sub, accent, href }) => {
            const a = accentMap[accent]
            return (
              <div
                key={label}
                className="relative bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/80 group overflow-hidden"
              >
                {/* top accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] ${a.bar} opacity-50 group-hover:opacity-90 transition-opacity`} />

                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border ${a.badge} mb-4 ring-2 ${a.ring}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
                {href ? (
                  <a href={href} className={`${a.icon} font-semibold text-sm hover:underline underline-offset-2 transition-colors block`}>
                    {value}
                  </a>
                ) : (
                  <p className="text-gray-800 font-semibold text-sm">{value}</p>
                )}
                <p className="text-gray-400 text-xs mt-1 leading-relaxed">{sub}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Main: form + sidebar ── */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* Form card */}
          <div className="lg:col-span-3 bg-white border border-gray-200 rounded-3xl p-8 lg:p-10 shadow-sm">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-16">
                <div className="relative mb-8">
                  <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                    <CheckCircleIcon className="w-10 h-10 text-emerald-500" />
                  </div>
                  <div className="absolute inset-0 rounded-full bg-emerald-100/50 animate-ping" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">Message envoyé !</h3>
                <p className="text-gray-500 max-w-sm leading-relaxed text-sm">
                  Merci pour votre message. Notre équipe vous répondra dans les 48 heures ouvrées.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setForm({ name: '', email: '', organization: '', subject: '', message: '' })
                  }}
                  className="mt-8 px-6 py-2.5 border border-gray-200 hover:border-emerald-400 hover:text-emerald-600 text-gray-500 text-sm rounded-xl transition-all"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-black text-gray-900 mb-1">Envoyer un message</h2>
                  <p className="text-gray-500 text-sm">Tous les champs marqués <span className="text-emerald-500">*</span> sont obligatoires.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                        Nom complet <span className="text-emerald-500">*</span>
                      </label>
                      <input
                        type="text" name="name" required
                        value={form.name} onChange={handleChange}
                        placeholder="Jean Rakoto"
                        className={fieldClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                        Email <span className="text-emerald-500">*</span>
                      </label>
                      <input
                        type="email" name="email" required
                        value={form.email} onChange={handleChange}
                        placeholder="jean@example.mg"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      Organisation / Institution
                    </label>
                    <input
                      type="text" name="organization"
                      value={form.organization} onChange={handleChange}
                      placeholder="Nom de votre organisation"
                      className={fieldClass}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      Sujet <span className="text-emerald-500">*</span>
                    </label>
                    <select
                      name="subject" required
                      value={form.subject} onChange={handleChange}
                      className={fieldClass + ' appearance-none cursor-pointer'}
                    >
                      <option value="" disabled>Sélectionnez un sujet…</option>
                      {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      Message <span className="text-emerald-500">*</span>
                    </label>
                    <textarea
                      name="message" required rows={5}
                      value={form.message} onChange={handleChange}
                      placeholder="Décrivez votre demande en détail…"
                      className={fieldClass + ' resize-none leading-relaxed'}
                    />
                  </div>

                  {/* Character hint */}
                  <p className="text-[11px] text-gray-400 text-right -mt-1">
                    {form.message.length} caractères
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-400/30 hover:-translate-y-0.5 active:translate-y-0 text-sm"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Envoi en cours…
                      </>
                    ) : (
                      <>
                        <PaperAirplaneIcon className="w-4 h-4" />
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-5">

            {/* Map */}
            <div className="relative bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm" style={{ height: 240 }}>
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=47.4%2C-19.0%2C47.7%2C-18.8&layer=mapnik"
                className="w-full h-full"
                style={{ filter: 'none' }}
                title="Carte Antananarivo"
              />
              {/* map label pin */}
              <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl px-3 py-1.5 shadow-sm">
                <MapPinIcon className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                <span className="text-[11px] font-semibold text-gray-700">Antananarivo</span>
              </div>
            </div>

            {/* About + Response times */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <p className="text-[10px] font-bold text-gray-700 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span className="w-3 h-0.5 bg-emerald-500 rounded" />
                  À propos de l'AND
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  L'Autorité Nationale Désignée (AND) est rattachée au Ministère de l'Environnement
                  et de Développement Durable de Madagascar. Elle coordonne l'accès national aux
                  financements climatiques du GCF depuis 2018.
                </p>
              </div>

              <div className="h-px bg-gray-100" />

              <div>
                <p className="text-[10px] font-bold text-gray-700 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-3 h-0.5 bg-cyan-500 rounded" />
                  Délais de réponse
                </p>
                <div className="space-y-3">
                  {responseTimes.map(({ type, time, dot }) => (
                    <div key={type} className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
                        <span className="text-xs text-gray-500">{type}</span>
                      </div>
                      <span className="text-xs font-bold text-gray-800 tabular-nums">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Resources */}
            <div className="relative bg-white border border-emerald-200 rounded-2xl p-5 overflow-hidden shadow-sm">
              {/* subtle gradient fill */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/60 via-transparent to-cyan-50/40 pointer-events-none" />
              <div className="relative">
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-3 h-0.5 bg-emerald-500 rounded" />
                  Ressources utiles
                </p>
                <ul className="space-y-1">
                  {[
                    { label: 'Guide de soumission GCF', href: '#' },
                    { label: "Plan National d'Adaptation (PNA)", href: '#' },
                    { label: 'Portail officiel GCF', href: 'https://www.greenclimate.fund' },
                  ].map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl hover:bg-emerald-50 text-sm text-gray-500 hover:text-emerald-600 transition-all group"
                      >
                        <span>{label}</span>
                        <ArrowTopRightOnSquareIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 flex-shrink-0 transition-opacity" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}