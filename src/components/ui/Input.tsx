import type { InputHTMLAttributes } from 'react'
import { forwardRef } from 'react'
import type { ReactNode } from 'react'
import clsx from 'clsx'

interface Props extends InputHTMLAttributes<HTMLInputElement> { label?: string; error?: string; icon?: ReactNode }

export const Input = forwardRef<HTMLInputElement, Props>(({ label, error, icon, className = '', ...props }, ref) => (
  <div className="space-y-1">
    {label && <label className="block text-xs font-medium text-slate-400">{label}</label>}
    <div className="relative">
      {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">{icon}</span>}
      <input
        ref={ref}
        className={clsx(
          'w-full bg-slate-900/60 border rounded-lg text-sm text-slate-200 placeholder-slate-600 outline-none transition-all duration-150',
          'focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20',
          icon ? 'pl-9 pr-3 py-2' : 'px-3 py-2',
          error ? 'border-red-500/50' : 'border-white/10',
          className
        )}
        {...props}
      />
    </div>
    {error && <p className="text-xs text-red-400">{error}</p>}
  </div>
))
Input.displayName = 'Input'