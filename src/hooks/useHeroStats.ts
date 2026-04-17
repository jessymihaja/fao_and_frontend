import { useState, useEffect, useCallback } from 'react'
import { heroStatApi } from '../api/heroStatApi'
import type { HeroStat, HeroStatFormData } from '../types/heroStat'

export function useHeroStats() {
  const [stats, setStats]     = useState<HeroStat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)

  // ── Fetch ───────────────────────────────────────────────────────────────
  const fetchStats = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await heroStatApi.list()
      setStats(data)
    } catch {
      setError('Impossible de charger les statistiques.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchStats() }, [fetchStats])

  // ── Create ──────────────────────────────────────────────────────────────
  const createStat = useCallback(async (data: HeroStatFormData) => {
    const newStat = await heroStatApi.create(data)
    setStats(prev => [...prev, newStat])
    return newStat
  }, [])

  // ── Update ──────────────────────────────────────────────────────────────
  const updateStat = useCallback(async (id: number, data: Partial<HeroStatFormData>) => {
    const updated = await heroStatApi.update(id, data)
    setStats(prev => prev.map(s => s.id === id ? updated : s))
    return updated
  }, [])

  // ── Delete ──────────────────────────────────────────────────────────────
  const deleteStat = useCallback(async (id: number) => {
    await heroStatApi.remove(id)
    setStats(prev => prev.filter(s => s.id !== id))
  }, [])

  // ── Reorder (optimistic) ────────────────────────────────────────────────
  const reorderStats = useCallback(async (newOrder: HeroStat[]) => {
    setStats(newOrder)
    await heroStatApi.reorder(newOrder.map(s => s.id))
  }, [])

  return { stats, loading, error, fetchStats, createStat, updateStat, deleteStat, reorderStats }
}