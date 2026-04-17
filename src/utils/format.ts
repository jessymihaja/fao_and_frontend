// ── Monnaie ───────────────────────────────────────────────────────────────────
export const fmtCurrency = (n: number | undefined | null, _currency = 'USD') => {
  const v = n ?? 0
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(2)}M`
  if (v >= 1_000)     return `$${(v / 1_000).toFixed(0)}k`
  return `$${v.toLocaleString()}`
}

// ── Pourcentage ───────────────────────────────────────────────────────────────
export const fmtPercent = (n: number | undefined | null) =>
  `${Math.round(n ?? 0)}%`

// ── Dates ─────────────────────────────────────────────────────────────────────
export const fmtDate = (d: string | undefined | null) => {
  if (!d) return '—'
  const dt = new Date(d)
  return isNaN(dt.getTime()) ? '—' : dt.toLocaleDateString('fr-FR')
}

export const fmtDateTime = (d: string | undefined | null) => {
  if (!d) return '—'
  const dt = new Date(d)
  return isNaN(dt.getTime()) ? '—' : dt.toLocaleString('fr-FR')
}

// ── Taille fichier ────────────────────────────────────────────────────────────
export const fmtFileSize = (bytes: number | undefined | null) => {
  const b = bytes ?? 0
  if (b >= 1_048_576) return `${(b / 1_048_576).toFixed(1)} MB`
  if (b >= 1_024)     return `${(b / 1_024).toFixed(0)} KB`
  return `${b} B`
}

// ── Labels — alignés sur les enums de la base de données ─────────────────────
export const PHASE_LABELS: Record<string, string> = {
  concept_note:     'Concept Note',
  funding_proposal: 'Funding Proposal',
  approved:         'Approuvé',
  in_progress:      'En cours',
  closed:           'Clôturé',
}

// ⚠ Secteurs : adaptation / attenuation / mixed  (PAS mitigation/cross_cutting)
export const SECTOR_LABELS: Record<string, string> = {
  adaptation: 'Adaptation',
  attenuation: 'Atténuation',
  mixed:       'Transversal',
}

export const ROLE_LABELS: Record<string, string> = {
  admin:             'Administrateur',
  project_manager:   'Resp. Projet',
  financial_analyst: 'Analyste Fin.',
  consultant:        'Consultant',
  observer:          'Observateur',
}

export const PHASE_COLORS: Record<string, string> = {
  concept_note:     'amber',
  funding_proposal: 'blue',
  approved:         'teal',
  in_progress:      'green',
  closed:           'gray',
}