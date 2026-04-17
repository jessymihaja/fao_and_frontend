import type { ReactNode } from 'react'
import clsx from 'clsx'

interface CardProps { children: ReactNode; className?: string; hover?: boolean; onClick?: () => void }

export function Card({ children, className = '', hover, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx('bg-slate-800/60 border border-white/[0.06] rounded-xl p-5', hover && 'hover:border-white/[0.12] transition-all cursor-pointer', onClick && 'cursor-pointer', className)}
    >
      {children}
    </div>
  )
}

export function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  )
}