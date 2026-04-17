import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Circle, Popup } from 'react-leaflet'
import { XMarkIcon, MapPinIcon } from '@heroicons/react/24/outline'
import type { LatLngExpression } from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface Region {
  id: number
  name: string
  lat: number
  lng: number
  budget: string
  projects: number
  status: 'Actif' | 'En cours' | 'Planifié'
  color: string
  sector: string
}

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api'

async function fetchRegions(): Promise<Region[]> {
  const res = await fetch(`${API_BASE}/maps`, {
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const json = await res.json()

  const data = json.data || json || []
  return data as Region[]
}

function RegionModal({ region, onClose }: { region: Region; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="rounded-2xl p-6 max-w-sm w-full shadow-2xl border"
        style={{ backgroundColor: '#cecece42', borderColor: '#e2e8f0' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <MapPinIcon className="w-4 h-4 text-emerald-600" />
              <span className="text-xs text-emerald-600 font-semibold uppercase tracking-wider">Région</span>
            </div>
            <h3 className="text-xl font-black" style={{ color: '#0f172a' }}>{region.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg transition-all"
            style={{ color: '#64748b' }}
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl p-4 grid grid-cols-2 gap-4" style={{ backgroundColor: '#f1f5f9' }}>
            <div>
              <p className="text-xs" style={{ color: '#64748b' }}>Budget alloué</p>
              <p className="text-lg font-black" style={{ color: '#0f172a' }}>{region.budget}</p>
            </div>
            <div>
              <p className="text-xs" style={{ color: '#64748b' }}>Projets actifs</p>
              <p className="text-lg font-black" style={{ color: '#0f172a' }}>{region.projects}</p>
            </div>
          </div>

          <div className="rounded-xl p-4" style={{ backgroundColor: '#f1f5f9' }}>
            <p className="text-xs mb-1" style={{ color: '#64748b' }}>Secteur principal</p>
            <p className="text-sm font-medium" style={{ color: '#1e293b' }}>{region.sector}</p>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs" style={{ color: '#64748b' }}>Statut</span>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              region.status === 'Actif'    ? 'bg-emerald-100 text-emerald-700' :
              region.status === 'En cours' ? 'bg-cyan-100 text-cyan-700' :
                                             'bg-amber-100 text-amber-700'
            }`}>
              {region.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function MapMadagascar() {
  const [regions, setRegions] = useState<Region[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<Region | null>(null)

  const center: LatLngExpression = [-19, 47]

  useEffect(() => {
    fetchRegions()
      .then(data => setRegions(data))
      .catch(() => setError('Impossible de charger les données de la carte.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="py-24 relative" style={{ backgroundColor: '#f8fafc' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Titre */}
        <div className="text-center mb-12">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">
            Couverture nationale
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mt-2" style={{ color: '#0f172a' }}>
            Carte Interactive des Projets
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: '#64748b' }}>
            Cliquez sur une région pour découvrir les projets GCF en cours.{' '}
            {regions.length > 0 && (
              <span className="text-emerald-600 font-semibold">{regions.length} région(s) couverte(s)</span>
            )}
          </p>
        </div>

        {/* Carte */}
        <div
          className="relative rounded-3xl overflow-hidden shadow-xl border"
          style={{ height: '560px', borderColor: '#e2e8f0' }}
        >
          <div
            className="absolute inset-0 pointer-events-none z-10 rounded-3xl"
            style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(248,250,252,0.6))' }}
          />

          {loading && (
            <div className="absolute inset-0 z-20 flex items-center justify-center" style={{ backgroundColor: '#f8fafc' }}>
              <div className="flex flex-col items-center gap-3">
                <svg className="animate-spin w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".25" />
                  <path d="M22 12a10 10 0 01-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <p className="text-sm" style={{ color: '#64748b' }}>Chargement de la carte…</p>
              </div>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 z-20 flex items-center justify-center" style={{ backgroundColor: '#f8fafc' }}>
              <div className="text-center">
                <p className="text-sm font-medium text-red-500">{error}</p>
                <button
                  onClick={() => { setError(null); setLoading(true); fetchRegions().then(setRegions).catch(() => setError('Erreur réseau.')).finally(() => setLoading(false)) }}
                  className="mt-3 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-all"
                >
                  Réessayer
                </button>
              </div>
            </div>
          )}

          {!loading && !error && regions.length === 0 && (
            <div className="absolute inset-0 z-20 flex items-center justify-center" style={{ backgroundColor: '#f8fafc' }}>
              <div className="text-center">
                <MapPinIcon className="w-10 h-10 mx-auto mb-3" style={{ color: '#cbd5e1' }} />
                <p className="text-sm" style={{ color: '#64748b' }}>Aucune région enregistrée.</p>
                <p className="text-xs mt-1" style={{ color: '#94a3b8' }}>
                  Ajoutez des régions via le panneau d'administration.
                </p>
              </div>
            </div>
          )}

          <MapContainer
            center={center}
            zoom={5.5}
            style={{ height: '100%', width: '100%', background: '#e2e8f0' }}
            zoomControl={false}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
            />

            {regions.map(r => (
              <Circle
                key={r.id}
                center={[r.lat, r.lng] as LatLngExpression}
                radius={r.projects * 15000}
                pathOptions={{
                  color: r.color,
                  fillColor: r.color,
                  fillOpacity: 0.25,
                  weight: 2,
                  opacity: 0.8,
                }}
                eventHandlers={{ click: () => setSelected(r) }}
              >
                <Popup>
                  <div style={{
                    background: '#ffffff', color: '#1e293b',
                    borderRadius: '12px', padding: '12px', minWidth: '180px',
                  }}>
                    <p style={{ fontWeight: 700, fontSize: '14px', marginBottom: '6px' }}>{r.name}</p>
                    <p style={{ fontSize: '12px', color: '#64748b' }}>
                      Budget : <strong style={{ color: '#059669' }}>{r.budget}</strong>
                    </p>
                    <p style={{ fontSize: '12px', color: '#64748b' }}>Projets : {r.projects}</p>
                    <button
                      onClick={() => setSelected(r)}
                      style={{ marginTop: '8px', fontSize: '11px', color: '#059669', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    >
                      Voir détails →
                    </button>
                  </div>
                </Popup>
              </Circle>
            ))}
          </MapContainer>

          {/* Légende */}
          <div className="absolute bottom-6 left-6 z-20 rounded-xl p-3 border shadow-sm" style={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0' }}>
            <p className="text-xs font-semibold mb-2" style={{ color: '#334155' }}>Légende</p>
            <div className="space-y-1.5">
              {[
                { color: '#10b981', label: 'Actif' },
                { color: '#06b6d4', label: 'En cours' },
                { color: '#f59e0b', label: 'Planifié' },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ background: color, opacity: 0.8 }} />
                  <span className="text-xs" style={{ color: '#64748b' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute top-4 right-4 z-20 rounded-xl px-3 py-2 border shadow-sm" style={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0' }}>
            <p className="text-xs" style={{ color: '#64748b' }}>Cliquez sur un cercle pour les détails</p>
          </div>
        </div>
      </div>

      {selected && <RegionModal region={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}