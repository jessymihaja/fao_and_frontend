import clsx from 'clsx'
import type { ButtonHTMLAttributes } from 'react'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-blue-600 hover:bg-blue-500 text-white border-transparent',
  outline: 'bg-transparent hover:bg-white/5 text-slate-300 border-white/20',
  ghost:   'bg-transparent hover:bg-white/5 text-slate-400 border-transparent',
  danger:  'bg-red-600/20 hover:bg-red-600/30 text-red-400 border-red-500/30',
}
const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-sm',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant; size?: Size; loading?: boolean; icon?: ReactNode
}

export function Button({ children, variant = 'primary', size = 'md', loading, icon, className = '', disabled, ...props }: Props) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx('inline-flex items-center gap-2 font-medium rounded-lg border transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]', variants[variant], sizes[size], className)}
      {...props}
    >
      {loading ? <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" /> : icon}
      {children}
    </button>
  )
}