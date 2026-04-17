import type { ReactNode } from 'react'

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">{children}</table>
    </div>
  )
}
export function Thead({ children }: { children: ReactNode }) {
  return <thead><tr className="border-b border-white/[0.06]">{children}</tr></thead>
}
export function Th({ children }: { children: ReactNode }) {
  return <th className="text-left text-[10.5px] font-semibold text-slate-500 uppercase tracking-wider px-3 py-2.5 whitespace-nowrap">{children}</th>
}
export function Tbody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-white/[0.04]">{children}</tbody>
}
export function Tr({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return <tr onClick={onClick} className={`${onClick ? 'cursor-pointer' : ''} hover:bg-white/[0.02] transition-colors`}>{children}</tr>
}
export function Td({ children, className = '', colSpan }: { children: ReactNode; className?: string; colSpan?: number }) {
  return <td className={`px-3 py-3 text-sm text-slate-400 align-middle ${className}`} colSpan={colSpan} >{children}</td>
}