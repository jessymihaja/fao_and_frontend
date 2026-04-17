interface Props { title: string; subtitle?: string; actions?: React.ReactNode }

export function Header({ title, subtitle, actions }: Props) {
  return (
    <div className="h-14 bg-slate-900 border-b border-white/[0.06] flex items-center px-6 gap-4 sticky top-0 z-30">
      <div className="flex-1 min-w-0">
        <h1 className="text-[15px] font-semibold text-slate-100 truncate">{title}</h1>
        {subtitle && <p className="text-[11px] text-slate-500 truncate">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
    </div>
  )
}
