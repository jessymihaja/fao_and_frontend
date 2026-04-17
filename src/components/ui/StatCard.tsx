interface Props { label: string; value: string; meta?: string; trend?: string; trendUp?: boolean; accent?: string }

export function StatCard({ label, value, meta, trend, trendUp, accent = 'from-blue-500 to-cyan-400' }: Props) {
  return (
    <div className="relative bg-slate-800/60 border border-white/[0.06] rounded-xl p-5 overflow-hidden">
      <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${accent}`} />
      <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-3">{label}</p>
      <p className="text-2xl font-bold text-slate-100 leading-none mb-2">{value}</p>
      {(meta || trend) && (
        <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
          {trend && <span className={trendUp ? 'text-emerald-400' : 'text-red-400'}>{trendUp ? '↑' : '↓'} {trend}</span>}
          {meta}
        </p>
      )}
    </div>
  )
}
