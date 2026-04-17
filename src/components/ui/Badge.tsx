import type { ReactNode } from 'react'
import clsx from 'clsx'

type Variant = 'green' | 'amber' | 'blue' | 'red' | 'teal' | 'purple' | 'gray'

const styles: Record<Variant, string> = {
  green:  'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  amber:  'bg-amber-500/15 text-amber-400 border-amber-500/20',
  blue:   'bg-blue-500/15 text-blue-400 border-blue-500/20',
  red:    'bg-red-500/15 text-red-400 border-red-500/20',
  teal:   'bg-teal-500/15 text-teal-400 border-teal-500/20',
  purple: 'bg-violet-500/15 text-violet-400 border-violet-500/20',
  gray:   'bg-slate-500/15 text-slate-400 border-slate-500/20',
}

export function Badge({ children, variant = 'blue', className = '' }: { children: ReactNode; variant?: Variant; className?: string }) {
  return (
    <span className={clsx('inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border', styles[variant], className)}>
      {children}
    </span>
  )
}