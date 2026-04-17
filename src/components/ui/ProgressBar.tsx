import clsx from 'clsx'

interface Props { value: number; max?: number; size?: 'sm' | 'md'; color?: 'blue' | 'green' | 'amber' | 'red' }

const colors = {
  blue:  'from-blue-500 to-cyan-400',
  green: 'from-emerald-500 to-green-400',
  amber: 'from-amber-500 to-orange-400',
  red:   'from-red-500 to-rose-400',
}

export function ProgressBar({ value, max = 100, size = 'sm', color }: Props) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const auto = pct >= 70 ? 'green' : pct >= 35 ? 'blue' : 'amber'
  const c = color ?? auto
  return (
    <div className={clsx('w-full bg-slate-900/60 rounded-full overflow-hidden', size === 'sm' ? 'h-1.5' : 'h-2.5')}>
      <div className={clsx('h-full bg-gradient-to-r rounded-full transition-all duration-500', colors[c])} style={{ width: `${pct}%` }} />
    </div>
  )
}
