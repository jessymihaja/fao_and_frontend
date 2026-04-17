import { useState } from 'react'
import type { FormEvent } from 'react'
import { publicApi } from '@/api/index'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import toast from 'react-hot-toast'

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault(); setLoading(true)
    try {
      await publicApi.sendContact(form)
      toast.success('Message envoyé !')
      setSent(true)
    } catch (err: any) { toast.error(err.response?.data?.message ?? 'Erreur envoi') }
    finally { setLoading(false) }
  }

  if (sent) return (
    <div className="max-w-lg mx-auto text-center py-16">
      <div className="text-5xl mb-4">✅</div>
      <h2 className="text-xl font-bold text-slate-100 mb-2">Message envoyé !</h2>
      <p className="text-slate-500 mb-6">Nous vous répondrons dans les 48 heures ouvrables.</p>
      <Button variant="outline" onClick={() => setSent(false)}>Envoyer un autre message</Button>
    </div>
  )

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-100 mb-2">Nous Contacter</h1>
      <p className="text-slate-500 mb-8">Autorité Nationale Désignée GCF — Madagascar</p>
      <div className="grid grid-cols-2 gap-8">
        <form onSubmit={submit} className="space-y-4">
          <Input label="Nom complet *" value={form.name} onChange={set('name')} required />
          <Input label="Email *" type="email" value={form.email} onChange={set('email')} required />
          <Select label="Sujet *" value={form.subject} onChange={set('subject')} required>
            <option value="">Sélectionner...</option>
            {['Question générale','Projet GCF','Financement climatique','Accréditation','Support technique','Partenariat'].map(s => <option key={s} value={s}>{s}</option>)}
          </Select>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Message * (min 10 caractères)</label>
            <textarea className="w-full bg-slate-900/60 border border-white/10 rounded-lg text-sm text-slate-200 px-3 py-2 outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 min-h-[120px] resize-y" value={form.message} onChange={set('message')} minLength={10} required />
          </div>
          <Button type="submit" loading={loading} className="w-full justify-center">📨 Envoyer le Message</Button>
        </form>

        <div className="space-y-4">
          {[
            { icon: '🏢', label: 'Adresse', val: 'Ministère de l\'Environnement et du Développement Durable\nAntananarivo 101, Madagascar' },
            { icon: '📧', label: 'Email', val: 'and@environnement.gov.mg' },
            { icon: '📞', label: 'Téléphone', val: '+261 20 22 XXX XX' },
            { icon: '🕒', label: 'Horaires', val: 'Lundi — Vendredi : 8h00 — 17h00' },
          ].map(({ icon, label, val }) => (
            <Card key={label} className="flex items-start gap-3 !py-3">
              <span className="text-xl">{icon}</span>
              <div><p className="text-xs text-slate-500 mb-0.5">{label}</p><p className="text-sm text-slate-300 whitespace-pre-line">{val}</p></div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
