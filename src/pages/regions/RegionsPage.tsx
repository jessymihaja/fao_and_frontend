// src/pages/regions/RegionsPage.tsx
// ✅ Utilise apiClient (axios) du projet — compatible avec authStore + token Sanctum

import { useState, useEffect, useCallback } from 'react'
import {
  PlusIcon, PencilSquareIcon, TrashIcon,
  XMarkIcon, MapPinIcon, CheckIcon, ExclamationTriangleIcon,
} from '@heroicons/react/24/outline'
import { Header } from '@/components/layout/Header'
import { apiClient } from '@/services/api'
import toast from 'react-hot-toast'

// ── Types ─────────────────────────────────────────────────────────────────────

export interface Region {
  id_map: number
  name: string
  lat: number
  lng: number
  budget: string
  projects: number
  status: 'Actif' | 'En cours' | 'Planifié'
  color: string
  sector: string
}

type RegionForm = Omit<Region, 'id_map'>

// ── API ───────────────────────────────────────────────────────────────────────

const regionApi = {
  // On pointe sur /maps et on gère le cas où Laravel ne wrappe pas dans "data"
  list: () => 
    apiClient.get('/maps').then(r => r.data.data || r.data),
    
  create: (body: RegionForm) => 
    apiClient.post('/maps', body).then(r => r.data.data || r.data),
    
  update: (id: number, b: RegionForm) => 
    apiClient.put(`/maps/${id}`, b).then(r => r.data.data || r.data),
    
  remove: (id: number) => 
    apiClient.delete(`/maps/${id}`),
}

// ── Constants ─────────────────────────────────────────────────────────────────

const STATUSES: Region['status'][] = ['Actif', 'En cours', 'Planifié']
const COLORS = [
  { value: '#10b981', label: 'Émeraude' },
  { value: '#06b6d4', label: 'Cyan' },
  { value: '#3b82f6', label: 'Bleu' },
  { value: '#8b5cf6', label: 'Violet' },
  { value: '#f59e0b', label: 'Ambre' },
  { value: '#ef4444', label: 'Rouge' },
]
const EMPTY: RegionForm = { name:'', lat:-19, lng:47, budget:'', projects:0, status:'Actif', color:'#10b981', sector:'' }

// ── StatusBadge ───────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: Region['status'] }) {
  const cls =
    status === 'Actif'    ? 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30' :
    status === 'En cours' ? 'bg-cyan-500/15 text-cyan-400 ring-cyan-500/30' :
                            'bg-amber-500/15 text-amber-400 ring-amber-500/30'
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ring-1 ${cls}`}>{status}</span>
}

// ── FormModal ─────────────────────────────────────────────────────────────────

function FormModal({ initial, onSave, onClose }: { initial: RegionForm | null; onSave: (d: RegionForm) => Promise<void>; onClose: () => void }) {
  const [form, setForm] = useState<RegionForm>(initial ?? EMPTY)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof RegionForm, string>>>({})

  const set = <K extends keyof RegionForm>(k: K, v: RegionForm[K]) => setForm(f => ({ ...f, [k]: v }))

  function validate() {
    const e: typeof errors = {}
    if (!form.name.trim())   e.name   = 'Requis'
    if (!form.budget.trim()) e.budget = 'Requis'
    if (!form.sector.trim()) e.sector = 'Requis'
    setErrors(e); return !Object.keys(e).length
  }

  async function submit() {
    if (!validate()) return
    setSaving(true)
    try { await onSave(form); onClose() }
    catch (e: any) { toast.error(e.response?.data?.message ?? 'Erreur') }
    finally { setSaving(false) }
  }

  const inp = (field: keyof RegionForm) =>
    `w-full bg-slate-800 border rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors[field] ? 'border-red-500' : 'border-white/10'}`

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-slate-900 border border-white/10 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.07]">
          <div className="flex items-center gap-2">
            <MapPinIcon className="w-5 h-5 text-blue-400" />
            <h2 className="text-base font-bold text-white">{initial ? 'Modifier la région' : 'Nouvelle région'}</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-all">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
        {/* Body */}
        <div className="px-6 py-5 space-y-4 max-h-[68vh] overflow-y-auto">
          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium">Nom *</label>
            <input className={inp('name')} placeholder="ex: Analamanga" value={form.name} onChange={e => set('name', e.target.value)} />
            {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Latitude</label>
              <input type="number" step="0.01" className={inp('lat')} value={form.lat} onChange={e => set('lat', parseFloat(e.target.value))} />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Longitude</label>
              <input type="number" step="0.01" className={inp('lng')} value={form.lng} onChange={e => set('lng', parseFloat(e.target.value))} />
            </div>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium">Budget *</label>
            <input className={inp('budget')} placeholder="ex: 28M USD" value={form.budget} onChange={e => set('budget', e.target.value)} />
            {errors.budget && <p className="text-xs text-red-400 mt-1">{errors.budget}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Nb projets</label>
              <input type="number" min={0} className={inp('projects')} value={form.projects} onChange={e => set('projects', parseInt(e.target.value, 10))} />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Statut</label>
              <select className={`${inp('status')} cursor-pointer`} value={form.status} onChange={e => set('status', e.target.value as Region['status'])}>
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium">Secteur *</label>
            <input className={inp('sector')} placeholder="ex: Énergie solaire & Transport durable" value={form.sector} onChange={e => set('sector', e.target.value)} />
            {errors.sector && <p className="text-xs text-red-400 mt-1">{errors.sector}</p>}
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-2 font-medium">Couleur sur la carte</label>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map(c => (
                <button key={c.value} type="button" onClick={() => set('color', c.value)} title={c.label}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${form.color === c.value ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  style={{ backgroundColor: c.value }} />
              ))}
            </div>
          </div>
        </div>
        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/[0.07]">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/[0.06] transition-all">Annuler</button>
          <button onClick={submit} disabled={saving}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-lg text-sm font-semibold text-white transition-all">
            {saving
              ? <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".25"/><path d="M22 12a10 10 0 01-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
              : <CheckIcon className="w-4 h-4" />}
            {saving ? 'Enregistrement…' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── DeleteModal ───────────────────────────────────────────────────────────────

function DeleteModal({ region, onConfirm, onClose }: { region: Region; onConfirm: () => Promise<void>; onClose: () => void }) {
  const [loading, setLoading] = useState(false)
  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-slate-900 border border-red-900/40 rounded-2xl p-6 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-red-500/15 flex items-center justify-center">
            <ExclamationTriangleIcon className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Supprimer la région</h3>
            <p className="text-xs text-slate-400 mt-0.5">Action irréversible.</p>
          </div>
        </div>
        <p className="text-sm text-slate-300 mb-6">Supprimer <strong className="text-white">{region.name}</strong> ?</p>
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/[0.06] transition-all">Annuler</button>
          <button disabled={loading} onClick={async () => { setLoading(true); await onConfirm(); setLoading(false) }}
            className="px-4 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 rounded-lg text-sm font-semibold text-white transition-all">
            {loading ? 'Suppression…' : 'Supprimer'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Page principale ───────────────────────────────────────────────────────────

export function RegionsPage() {
  const [regions, setRegions]           = useState<Region[]>([])
  const [loading, setLoading]           = useState(true)
  const [creating, setCreating]         = useState(false)
  const [editTarget, setEditTarget]     = useState<Region | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Region | null>(null)
  const [search, setSearch]             = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    try { setRegions(await regionApi.list()) }
    catch { toast.error('Impossible de charger les régions.') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  async function handleCreate(data: RegionForm) {
    const created = await regionApi.create(data)
    setRegions(r => [...r, created])
    toast.success(`Région "${created.name}" créée avec succès.`)
  }

  async function handleUpdate(data: RegionForm) {
    if (!editTarget) return
    const updated = await regionApi.update(editTarget.id_map, data)
    setRegions(r => r.map(x => x.id_map === updated.id ? updated : x))
    toast.success(`Région "${updated.name}" mise à jour.`)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    await regionApi.remove(deleteTarget.id_map)
    setRegions(r => r.filter(x => x.id_map !== deleteTarget.id_map))
    toast.success(`Région "${deleteTarget.name}" supprimée.`)
    setDeleteTarget(null)
  }

  const filtered = regions.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.sector.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col flex-1">
      <Header
        title="Régions GCF"
        subtitle={`Carte interactive · ${regions.length} région(s) enregistrée(s)`}
        actions={
          <button onClick={() => setCreating(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold text-white transition-all">
            <PlusIcon className="w-3.5 h-3.5" /> Nouvelle région
          </button>
        }
      />

      <div className="p-6 space-y-4">
        {/* Recherche */}
        <input
          className="w-full max-w-sm bg-slate-800 border border-white/10 rounded-xl px-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          placeholder="Rechercher par nom ou secteur…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {/* Tableau */}
        <div className="bg-slate-900 border border-white/[0.06] rounded-2xl overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-20 gap-2 text-slate-500 text-sm">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".25"/>
                <path d="M22 12a10 10 0 01-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              Chargement…
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <MapPinIcon className="w-8 h-8 mx-auto mb-3 text-slate-700" />
              <p className="text-slate-500 text-sm">{search ? 'Aucun résultat.' : 'Aucune région. Créez la première !'}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-white/[0.06]">
                    <th className="text-left px-5 py-3">Région</th>
                    <th className="text-left px-5 py-3 hidden md:table-cell">Secteur</th>
                    <th className="text-left px-5 py-3">Budget</th>
                    <th className="text-left px-5 py-3 hidden lg:table-cell">Projets</th>
                    <th className="text-left px-5 py-3">Statut</th>
                    <th className="text-right px-5 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {filtered.map(r => (
                    <tr key={r.id_map} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: r.color }} />
                          <div>
                            <p className="font-medium text-slate-200">{r.name}</p>
                            <p className="text-[10px] text-slate-600">{r.lat}, {r.lng}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 hidden md:table-cell text-slate-400 text-xs max-w-[180px] truncate">{r.sector}</td>
                      <td className="px-5 py-3 text-xs font-semibold text-emerald-400">{r.budget}</td>
                      <td className="px-5 py-3 hidden lg:table-cell text-slate-300 text-xs">{r.projects}</td>
                      <td className="px-5 py-3"><StatusBadge status={r.status} /></td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => setEditTarget(r)}
                            className="p-1.5 rounded-lg hover:bg-blue-500/10 text-slate-500 hover:text-blue-400 transition-all" title="Modifier">
                            <PencilSquareIcon className="w-4 h-4" />
                          </button>
                          <button onClick={() => setDeleteTarget(r)}
                            className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-all" title="Supprimer">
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
      </div>

      {creating && <FormModal initial={null} onSave={handleCreate} onClose={() => setCreating(false)} />}
      {editTarget && (
        <FormModal
          initial={{ name:editTarget.name, lat:editTarget.lat, lng:editTarget.lng, budget:editTarget.budget, projects:editTarget.projects, status:editTarget.status, color:editTarget.color, sector:editTarget.sector }}
          onSave={handleUpdate}
          onClose={() => setEditTarget(null)}
        />
      )}
      {deleteTarget && <DeleteModal region={deleteTarget} onConfirm={handleDelete} onClose={() => setDeleteTarget(null)} />}
    </div>
  )
}