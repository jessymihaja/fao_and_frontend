import { useState } from 'react'
import {
  PencilSquareIcon,
  TrashIcon,
  PlusIcon,
  XMarkIcon,
  CheckIcon,
  ArrowPathIcon,
  Bars3Icon,
} from '@heroicons/react/24/outline'
import { useHeroStats } from "../../hooks/useHeroStats"
import type { HeroStat, HeroStatFormData } from '../../types/heroStat'  // ← CORRIGÉ

// ─── CircleStat preview (identique au HeroSlider) ───────────────────────────
function CircleStatPreview({
  value,
  label,
  percent,
  color,
  size = 112,
}: {
  value: string
  label: string
  percent: number
  color: string
  size?: number
}) {
  const r    = (size / 2) * 0.75
  const circ = 2 * Math.PI * r
  const dash = Math.min(Math.max(percent, 0), 100) / 100 * circ

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex items-center justify-center"
        style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90">
          <circle
            cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
          <circle
            cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke={color} strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            style={{ transition: 'stroke-dasharray 0.6s ease, stroke 0.4s ease' }} />
        </svg>
        <span className="absolute text-base font-black text-white tracking-tight">
          {value || '—'}
        </span>
      </div>
      <span className="text-[10px] font-semibold uppercase tracking-widest text-center text-white/60 leading-tight max-w-[90px]">
        {label || 'Label'}
      </span>
    </div>
  )
}

// ─── Formulaire (création + édition) ────────────────────────────────────────
const EMPTY_FORM: HeroStatFormData = {
  value: '',
  label: '',
  percent: 50,
  color: '#10b981',
  delay: '0.3s',
  sort_order: 0,
}

function StatForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: HeroStatFormData
  onSave: (d: HeroStatFormData) => void
  onCancel: () => void
  loading: boolean
}) {
  const [form, setForm] = useState<HeroStatFormData>(initial)
  const set = (key: keyof HeroStatFormData, value: string | number) =>
    setForm(prev => ({ ...prev, [key]: value }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Champs */}
      <div className="space-y-4">
        {/* Valeur affichée */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5">
            Valeur affichée
          </label>
          <input
            type="text"
            value={form.value}
            onChange={e => set('value', e.target.value)}
            placeholder="ex: 47+, 120M$, 22"
            maxLength={20}
            className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/30 transition"
          />
        </div>

        {/* Label */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5">
            Label
          </label>
          <input
            type="text"
            value={form.label}
            onChange={e => set('label', e.target.value)}
            placeholder="ex: Projets actifs"
            maxLength={80}
            className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/30 transition"
          />
        </div>

        {/* Pourcentage */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5">
            Pourcentage du cercle — <span style={{ color: form.color }}>{form.percent}%</span>
          </label>
          <input
            type="range" min={0} max={100}
            value={form.percent}
            onChange={e => set('percent', Number(e.target.value))}
            className="w-full accent-emerald-400"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>0%</span><span>50%</span><span>100%</span>
          </div>
        </div>

        {/* Couleur */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5">
            Couleur
          </label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={form.color}
              onChange={e => set('color', e.target.value)}
              className="w-10 h-10 rounded-lg cursor-pointer border border-slate-700 bg-transparent"
            />
            <input
              type="text"
              value={form.color}
              onChange={e => set('color', e.target.value)}
              placeholder="#10b981"
              maxLength={9}
              className="flex-1 bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-white text-sm font-mono focus:outline-none focus:border-emerald-500/60 transition"
            />
          </div>
          {/* Palette rapide */}
          <div className="flex gap-2 mt-2 flex-wrap">
            {['#10b981','#06b6d4','#8b5cf6','#f59e0b','#ef4444','#3b82f6','#ec4899'].map(c => (
              <button
                key={c}
                type="button"
                onClick={() => set('color', c)}
                className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${form.color === c ? 'border-white scale-110' : 'border-transparent'}`}
                style={{ background: c }}
              />
            ))}
          </div>
        </div>

        {/* Delay + Sort */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5">
              Délai animation
            </label>
            <input
              type="text"
              value={form.delay}
              onChange={e => set('delay', e.target.value)}
              placeholder="0.3s"
              maxLength={10}
              className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60 transition"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5">
              Ordre (sort)
            </label>
            <input
              type="number"
              value={form.sort_order}
              onChange={e => set('sort_order', Number(e.target.value))}
              min={0}
              className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60 transition"
            />
          </div>
        </div>
      </div>

      {/* Preview live */}
      <div className="flex flex-col items-center justify-center bg-slate-900/70 rounded-2xl border border-slate-700/40 p-8 gap-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          Aperçu en direct
        </span>
        <CircleStatPreview
          value={form.value}
          label={form.label}
          percent={form.percent}
          color={form.color}
          size={140}
        />
        <div className="text-center">
          <div className="text-[11px] text-slate-500 font-mono">{form.color}</div>
          <div className="text-[11px] text-slate-500">{form.percent}% · delay {form.delay}</div>
        </div>
      </div>

      {/* Boutons */}
      <div className="lg:col-span-2 flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700/60 text-slate-300 hover:text-white hover:border-slate-600 transition text-sm font-medium">
          <XMarkIcon className="w-4 h-4" />
          Annuler
        </button>
        <button
          type="button"
          disabled={loading || !form.value || !form.label}
          onClick={() => onSave(form)}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition text-sm disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-600/20">
          {loading
            ? <ArrowPathIcon className="w-4 h-4 animate-spin" />
            : <CheckIcon className="w-4 h-4" />}
          Enregistrer
        </button>
      </div>
    </div>
  )
}

// ─── Composant principal CRUD ────────────────────────────────────────────────
export function HeroStatsCrud() {
  const { stats, loading, error, createStat, updateStat, deleteStat, fetchStats } = useHeroStats()

  const [mode, setMode]         = useState<'list' | 'create' | 'edit'>('list')
  const [editing, setEditing]   = useState<HeroStat | null>(null)
  const [saving, setSaving]     = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [toast, setToast]       = useState<{ msg: string; isError: boolean } | null>(null)

  const showToast = (msg: string, isError = false) => {
    setToast({ msg, isError })
    setTimeout(() => setToast(null), 3000)
  }

  const openEdit = (stat: HeroStat) => {
    setEditing(stat)
    setMode('edit')
  }

  const handleSave = async (data: HeroStatFormData) => {
    setSaving(true)
    try {
      if (mode === 'create') {
        await createStat(data)
        showToast('Statistique créée !')
      } else if (editing) {
        await updateStat(editing.id, data)
        showToast('Statistique mise à jour !')
      }
      setMode('list')
      setEditing(null)
    } catch (err) {
      // Affiche le message d'erreur API si disponible
      const message = err instanceof Error ? err.message : 'Erreur lors de l\'enregistrement.'
      showToast(message, true)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    setSaving(true)
    try {
      await deleteStat(id)
      showToast('Statistique supprimée.')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur lors de la suppression.'
      showToast(message, true)
    } finally {
      setSaving(false)
      setDeleteId(null)
    }
  }

  const handleCancel = () => {
    setMode('list')
    setEditing(null)
  }

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">
              Statistiques Hero
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Gérez les cercles de statistiques affichés sur le slider principal.
            </p>
          </div>
          {mode === 'list' && (
            <button
              onClick={() => setMode('create')}
              className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition shadow-lg shadow-emerald-600/20 text-sm">
              <PlusIcon className="w-4 h-4" />
              Nouvelle stat
            </button>
          )}
        </div>

        {/* Toast */}
        {toast && (
          <div className={`fixed top-6 right-6 z-50 flex items-center gap-2 border text-sm font-medium px-5 py-3 rounded-2xl shadow-xl ${
            toast.isError
              ? 'bg-red-900/80 border-red-700 text-red-200'
              : 'bg-slate-800 border-slate-700 text-white animate-pulse'
          }`}>
            {toast.isError
              ? <XMarkIcon className="w-4 h-4 text-red-400" />
              : <CheckIcon className="w-4 h-4 text-emerald-400" />}
            {toast.msg}
          </div>
        )}

        {/* Error banner (fetch) */}
        {error && (
          <div className="mb-6 flex items-center gap-3 bg-red-500/10 border border-red-500/20 text-red-400 px-5 py-3 rounded-xl text-sm">
            {error}
            <button onClick={fetchStats} className="ml-auto text-red-300 hover:text-white transition" title="Réessayer">
              <ArrowPathIcon className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ── FORMULAIRE ── */}
        {(mode === 'create' || mode === 'edit') && (
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-8 mb-8 backdrop-blur-sm">
            <h2 className="text-base font-bold text-white mb-6">
              {mode === 'create' ? '➕ Nouvelle statistique' : '✏️ Modifier la statistique'}
            </h2>
            <StatForm
              initial={editing
                ? { value: editing.value, label: editing.label, percent: editing.percent, color: editing.color, delay: editing.delay, sort_order: editing.sort_order }
                : { ...EMPTY_FORM, sort_order: stats.length }
              }
              onSave={handleSave}
              onCancel={handleCancel}
              loading={saving}
            />
          </div>
        )}

        {/* ── LISTE ── */}
        {loading ? (
          <div className="flex items-center justify-center py-24 text-slate-500">
            <ArrowPathIcon className="w-6 h-6 animate-spin mr-3" />
            Chargement…
          </div>
        ) : stats.length === 0 ? (
          <div className="text-center py-24 text-slate-500">
            <p className="text-lg font-semibold mb-2">Aucune statistique</p>
            <p className="text-sm">Créez votre première stat avec le bouton ci-dessus.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {stats.map(stat => (
              <div
                key={stat.id}
                className="group flex items-center gap-5 bg-slate-900/50 hover:bg-slate-900/80 border border-slate-800/60 hover:border-slate-700/60 rounded-2xl px-5 py-4 transition-all">

                {/* Drag handle */}
                <Bars3Icon className="w-4 h-4 text-slate-600 cursor-grab flex-shrink-0" />

                {/* Cercle miniature */}
                <CircleStatPreview
                  value={stat.value}
                  label={stat.label}
                  percent={stat.percent}
                  color={stat.color}
                  size={72}
                />

                {/* Infos */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-black text-white text-lg">{stat.value}</span>
                    <span className="text-slate-400 text-sm">·</span>
                    <span className="text-slate-300 text-sm font-medium">{stat.label}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block"
                        style={{ background: stat.color }} />
                      {stat.color}
                    </span>
                    <span>{stat.percent}%</span>
                    <span>delay: {stat.delay}</span>
                    <span>ordre: {stat.sort_order}</span>
                  </div>
                </div>

                {/* Barre de progression */}
                <div className="hidden sm:block w-32">
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${stat.percent}%`, background: stat.color }} />
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1 text-right">{stat.percent}%</div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openEdit(stat)}
                    className="p-2 rounded-lg hover:bg-slate-700/60 text-slate-400 hover:text-white transition">
                    <PencilSquareIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteId(stat.id)}
                    className="p-2 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition">
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── MODAL CONFIRMATION SUPPRESSION ── */}
        {deleteId !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl">
              <h3 className="text-lg font-black text-white mb-2">Supprimer cette stat ?</h3>
              <p className="text-sm text-slate-400 mb-6">
                Cette action est irréversible. La statistique sera retirée du slider.
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setDeleteId(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:text-white transition text-sm font-medium">
                  Annuler
                </button>
                <button
                  onClick={() => handleDelete(deleteId)}
                  disabled={saving}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold transition text-sm disabled:opacity-50">
                  {saving
                    ? <ArrowPathIcon className="w-4 h-4 animate-spin" />
                    : <TrashIcon className="w-4 h-4" />}
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}