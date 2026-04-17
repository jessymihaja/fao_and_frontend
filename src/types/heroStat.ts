// src/types/heroStat.ts

export interface HeroStat {
  id: number
  value: string        // ex: "47+", "120M$"
  label: string        // ex: "Projets actifs"
  percent: number      // 0–100
  color: string        // hex ex: "#10b981"
  delay: string        // ex: "0.3s"
  sort_order: number
  created_at: string
  updated_at: string
}

export type HeroStatPayload = Omit<HeroStat, 'id' | 'created_at' | 'updated_at'>

export type HeroStatFormData = {
  value: string
  label: string
  percent: number
  color: string
  delay: string
  sort_order: number
}