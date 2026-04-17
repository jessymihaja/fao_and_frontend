import type { HeroStat, HeroStatFormData } from '@/types/heroStat'
import { useAuthStore } from '@/store/authStore'

const BASE = '/api/heros'

/**
 * Lit le token depuis le store Zustand SANS hook React.
 * useAuthStore.getState() est l'API Zustand pour accéder au state en dehors des composants.
 */
function authHeaders(): HeadersInit {
  const token = useAuthStore.getState().token

  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body?.message ?? `HTTP ${res.status}`)
  }
  // 204 No Content (DELETE) → pas de body JSON
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export const heroStatApi = {
  /** GET /api/hero-stats  — public, pas de token requis */
  list: (): Promise<HeroStat[]> =>
    fetch(BASE, {
      headers: { 'Accept': 'application/json' },
    }).then(r => handleResponse<HeroStat[]>(r)),

  /** GET /api/hero-stats/:id */
  get: (id: number): Promise<HeroStat> =>
    fetch(`${BASE}/${id}`, {
      headers: { 'Accept': 'application/json' },
    }).then(r => handleResponse<HeroStat>(r)),

  /** POST /api/hero-stats */
  create: (data: HeroStatFormData): Promise<HeroStat> =>
    fetch(BASE, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(data),
    }).then(r => handleResponse<HeroStat>(r)),

  /** PUT /api/hero-stats/:id */
  update: (id: number, data: Partial<HeroStatFormData>): Promise<HeroStat> =>
    fetch(`${BASE}/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(data),
    }).then(r => handleResponse<HeroStat>(r)),

  /** DELETE /api/hero-stats/:id */
  remove: (id: number): Promise<void> =>
    fetch(`${BASE}/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    }).then(r => handleResponse<void>(r)),

  /** PUT /api/hero-stats/reorder — body: { order: number[] } */
  reorder: (order: number[]): Promise<void> =>
    fetch(`${BASE}/reorder`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ order }),
    }).then(r => handleResponse<void>(r)),
}