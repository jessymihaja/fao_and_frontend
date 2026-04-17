import { useState, useEffect, useCallback } from 'react'
import {
  PlusIcon,
  PencilSquareIcon,
  TrashIcon,
  XMarkIcon,
  MapPinIcon,
  CheckIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline'

// ── Types ────────────────────────────────────────────────────────────────────

export interface Region {
  id: number
  name: string
  lat: number
  lng: number
  budget: string
  projects: number
  status: 'Actif' | 'En cours' | 'Planifié'
  color: string
  sector: string
  created_at?: string
  updated_at?: string
}

type RegionForm = Omit<Region, 'id' | 'created_at' | 'updated_at'>

// ── API service ───────────────────────────────────────────────────────────────

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api'

async function apiFetch<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message ?? `HTTP ${res.status}`)
  }
  return res.json() as Promise<T>
}

const regionApi = {
  list: () => apiFetch<{ data: Region[] }>('/regions').then(r => r.data),
  create: (body: RegionForm) =>
    apiFetch<{ data: Region }>('/regions', {
      method: 'POST',
      body: JSON.stringify(body),
    }).then(r => r.data),
  update: (id: number, body: RegionForm) =>
    apiFetch<{ data: Region }>(`/regions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }).then(r => r.data),
  remove: (id: number) =>
    apiFetch<void>(`/regions/${id}`, { method: 'DELETE' }),
}

// ── Constants ─────────────────────────────────────────────────────────────────

const STATUSES: Region['status'][] = ['Actif', 'En cours', 'Planifié']

const COLOR_OPTIONS = [
  { value: '#10b981', label: 'Émeraude' },
  { value: '#06b6d4', label: 'Cyan' },
  { value: '#3b82f6', label: 'Bleu' },
  { value: '#8b5cf6', label: 'Violet' },
  { value: '#f59e0b', label: 'Ambre' },
  { value: '#ef4444', label: 'Rouge' },
]

const EMPTY_FORM: RegionForm = {
  name: '',
  lat: -19,
  lng: 47,
  budget: '',
  projects: 0,
  status: 'Actif',
  color: '#10b981',
  sector: '',
}

// ── Status badge ──────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: Region['status'] }) {
  const cls =
    status === 'Actif'
      ? 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30'
      : status === 'En cours'
      ? 'bg-cyan-500/15 text-cyan-400 ring-cyan-500/30'
      : 'bg-amber-500/15 text-amber-400 ring-amber-500/30'
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ring-1 ${cls}`}>
      {status}
    </span>
  )
}

// ── Toast notification ────────────────────────────────────────────────────────

interface Toast { id: number; type: 'success' | 'error'; message: string }

function ToastContainer({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: number) => void }) {
  return (
    <div className="fixed top-5 right-5 z-[99999] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium pointer-events-auto transition-all animate-slide-in
            ${t.type === 'success'
              ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
              : 'bg-red-950 border-red-700 text-red-300'}`}
        >
          {t.type === 'success'
            ? <CheckIcon className="w-4 h-4 shrink-0" />
            : <ExclamationTriangleIcon className="w-4 h-4 shrink-0" />}
          {t.message}
          <button onClick={() => onDismiss(t.id)} className="ml-2 opacity-60 hover:opacity-100">
            <XMarkIcon className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  )
}

// ── Form Modal ────────────────────────────────────────────────────────────────

interface FormModalProps {
  initial: RegionForm | null
  onSave: (data: RegionForm) => Promise<void>
  onClose: () => void
}

function FormModal({ initial, onSave, onClose }: FormModalProps) {
  const [form, setForm] = useState<RegionForm>(initial ?? EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof RegionForm, string>>>({})

  const set = <K extends keyof RegionForm>(k: K, v: RegionForm[K]) =>
    setForm(f => ({ ...f, [k]: v }))

  function validate(): boolean {
    const e: typeof errors = {}
    if (!form.name.trim()) e.name = 'Nom requis'
    if (!form.budget.trim()) e.budget = 'Budget requis'
    if (!form.sector.trim()) e.sector = 'Secteur requis'
    if (form.projects < 0) e.projects = 'Valeur positive requise'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit() {
    if (!validate()) return
    setSaving(true)
    try {
      await onSave(form)
      onClose()
    } finally {
      setSaving(false)
    }
  }

  const inputCls = (field: keyof RegionForm) =>
    `w-full bg-slate-800 border rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500
     focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all
     ${errors[field] ? 'border-red-500' : 'border-white/10'}`

  return (
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border border-white/10 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.07]">
          <div className="flex items-center gap-2">
            <MapPinIcon className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white">
              {initial ? 'Modifier la région' : 'Nouvelle région'}
            </h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-all">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Nom */}
          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium">Nom de la région *</label>
            <input
              className={inputCls('name')}
              placeholder="ex: Analamanga"
              value={form.name}
              onChange={e => set('name', e.target.value)}
            />
            {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
          </div>

          {/* Lat / Lng */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Latitude *</label>
              <input
                type="number"
                step="0.01"
                className={inputCls('lat')}
                value={form.lat}
                onChange={e => set('lat', parseFloat(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Longitude *</label>
              <input
                type="number"
                step="0.01"
                className={inputCls('lng')}
                value={form.lng}
                onChange={e => set('lng', parseFloat(e.target.value))}
              />
            </div>
          </div>

          {/* Budget */}
          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium">Budget alloué *</label>
            <input
              className={inputCls('budget')}
              placeholder="ex: 28M USD"
              value={form.budget}
              onChange={e => set('budget', e.target.value)}
            />
            {errors.budget && <p className="text-xs text-red-400 mt-1">{errors.budget}</p>}
          </div>

          {/* Projects / Status */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Nombre de projets</label>
              <input
                type="number"
                min={0}
                className={inputCls('projects')}
                value={form.projects}
                onChange={e => set('projects', parseInt(e.target.value, 10))}
              />
              {errors.projects && <p className="text-xs text-red-400 mt-1">{errors.projects}</p>}
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Statut</label>
              <select
                className={`${inputCls('status')} cursor-pointer`}
                value={form.status}
                onChange={e => set('status', e.target.value as Region['status'])}
              >
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Secteur */}
          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium">Secteur principal *</label>
            <input
              className={inputCls('sector')}
              placeholder="ex: Énergie solaire & Transport durable"
              value={form.sector}
              onChange={e => set('sector', e.target.value)}
            />
            {errors.sector && <p className="text-xs text-red-400 mt-1">{errors.sector}</p>}
          </div>

          {/* Couleur */}
          <div>
            <label className="block text-xs text-slate-400 mb-2 font-medium">Couleur sur la carte</label>
            <div className="flex gap-2 flex-wrap">
              {COLOR_OPTIONS.map(c => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => set('color', c.value)}
                  title={c.label}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    form.color === c.value
                      ? 'border-white scale-110 shadow-lg'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/[0.07]">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/[0.06] transition-all"
          >
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50
                       rounded-lg text-sm font-semibold text-white transition-all"
          >
            {saving ? (
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".25" />
                <path d="M22 12a10 10 0 01-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            ) : (
              <CheckIcon className="w-4 h-4" />
            )}
            {saving ? 'Enregistrement…' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Delete confirm modal ───────────────────────────────────────────────────────

function DeleteModal({ region, onConfirm, onClose }: { region: Region; onConfirm: () => Promise<void>; onClose: () => void }) {
  const [loading, setLoading] = useState(false)
  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-slate-900 border border-red-900/40 rounded-2xl p-6 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-red-500/15 flex items-center justify-center shrink-0">
            <ExclamationTriangleIcon className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Supprimer la région</h3>
            <p className="text-xs text-slate-400 mt-0.5">Cette action est irréversible.</p>
          </div>
        </div>
        <p className="text-sm text-slate-300 mb-6">
          Voulez-vous vraiment supprimer <strong className="text-white">{region.name}</strong> ?
        </p>
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/[0.06] transition-all">
            Annuler
          </button>
          <button
            disabled={loading}
            onClick={async () => { setLoading(true); await onConfirm(); setLoading(false) }}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 rounded-lg text-sm font-semibold text-white transition-all"
          >
            {loading ? 'Suppression…' : 'Supprimer'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main CRUD page ────────────────────────────────────────────────────────────

export function RegionsCrud() {
  const [regions, setRegions] = useState<Region[]>([])
  const [loading, setLoading] = useState(true)
  const [editTarget, setEditTarget] = useState<Region | null>(null)
  const [creating, setCreating] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Region | null>(null)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [search, setSearch] = useState('')

  const toast = useCallback((type: Toast['type'], message: string) => {
    const id = Date.now()
    setToasts(t => [...t, { id, type, message }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000)
  }, [])

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setRegions(await regionApi.list())
    } catch {
      toast('error', 'Impossible de charger les régions.')
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => { load() }, [load])

  async function handleCreate(data: RegionForm) {
    const created = await regionApi.create(data)
    setRegions(r => [...r, created])
    toast('success', `Région "${created.name}" créée.`)
  }

  async function handleUpdate(data: RegionForm) {
    if (!editTarget) return
    const updated = await regionApi.update(editTarget.id, data)
    setRegions(r => r.map(x => x.id === updated.id ? updated : x))
    toast('success', `Région "${updated.name}" mise à jour.`)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    await regionApi.remove(deleteTarget.id)
    setRegions(r => r.filter(x => x.id !== deleteTarget.id))
    toast('success', `Région "${deleteTarget.name}" supprimée.`)
    setDeleteTarget(null)
  }

  const filtered = regions.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.sector.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <ToastContainer toasts={toasts} onDismiss={id => setToasts(t => t.filter(x => x.id !== id))} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <MapPinIcon className="w-6 h-6 text-emerald-400" />
            Gestion des régions GCF
          </h1>
          <p className="text-slate-500 text-sm mt-1">{regions.length} région(s) enregistrée(s)</p>
        </div>
        <button
          onClick={() => setCreating(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-sm font-semibold text-white transition-all shadow-lg shadow-emerald-900/30"
        >
          <PlusIcon className="w-4 h-4" />
          Nouvelle région
        </button>
      </div>

      {/* Search */}
      <div className="mb-5">
        <input
          className="w-full max-w-sm bg-slate-800 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
          placeholder="Rechercher par nom ou secteur…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-white/[0.07] rounded-2xl overflow-hidden shadow-xl">
        {loading ? (
          <div className="flex items-center justify-center py-24 text-slate-500 gap-3">
            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".25" />
              <path d="M22 12a10 10 0 01-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            Chargement…
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 text-slate-500">
            <MapPinIcon className="w-10 h-10 mx-auto mb-3 opacity-30" />
            {search ? 'Aucun résultat trouvé.' : 'Aucune région. Créez la première !'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-slate-500 uppercase tracking-wider border-b border-white/[0.06]">
                  <th className="text-left px-5 py-3">Région</th>
                  <th className="text-left px-5 py-3 hidden md:table-cell">Secteur</th>
                  <th className="text-left px-5 py-3 hidden sm:table-cell">Budget</th>
                  <th className="text-left px-5 py-3 hidden lg:table-cell">Projets</th>
                  <th className="text-left px-5 py-3">Statut</th>
                  <th className="text-right px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {filtered.map(r => (
                  <tr key={r.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ background: r.color }} />
                        <div>
                          <p className="font-semibold text-white">{r.name}</p>
                          <p className="text-xs text-slate-500">{r.lat}, {r.lng}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell text-slate-400 max-w-[200px] truncate">{r.sector}</td>
                    <td className="px-5 py-3.5 hidden sm:table-cell font-semibold text-emerald-400">{r.budget}</td>
                    <td className="px-5 py-3.5 hidden lg:table-cell text-slate-300">{r.projects}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={r.status} /></td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setEditTarget(r)}
                          className="p-1.5 rounded-lg hover:bg-emerald-500/10 text-slate-400 hover:text-emerald-400 transition-all"
                          title="Modifier"
                        >
                          <PencilSquareIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(r)}
                          className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-all"
                          title="Supprimer"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      {creating && (
        <FormModal
          initial={null}
          onSave={handleCreate}
          onClose={() => setCreating(false)}
        />
      )}
      {editTarget && (
        <FormModal
          initial={{
            name: editTarget.name, lat: editTarget.lat, lng: editTarget.lng,
            budget: editTarget.budget, projects: editTarget.projects,
            status: editTarget.status, color: editTarget.color, sector: editTarget.sector,
          }}
          onSave={handleUpdate}
          onClose={() => setEditTarget(null)}
        />
      )}
      {deleteTarget && (
        <DeleteModal
          region={deleteTarget}
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  )
}