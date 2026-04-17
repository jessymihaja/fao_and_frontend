import type { SelectHTMLAttributes } from 'react'
import { forwardRef } from 'react'
import clsx from 'clsx'

interface Props extends SelectHTMLAttributes<HTMLSelectElement> { label?: string; error?: string }

export const Select = forwardRef<HTMLSelectElement, Props>(({ label, error, className = '', children, ...props }, ref) => (
  <div className="space-y-1">
    {label && <label className="block text-xs font-medium text-slate-400">{label}</label>}
    <select
      ref={ref}
      className={clsx('w-full bg-slate-900/60 border rounded-lg text-sm text-slate-200 px-3 py-2 outline-none transition-all focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20',
        error ? 'border-red-500/50' : 'border-white/10', className)}
      {...props}
    >
      {children}
    </select>
    {error && <p className="text-xs text-red-400">{error}</p>}
  </div>
))
Select.displayName = 'Select'