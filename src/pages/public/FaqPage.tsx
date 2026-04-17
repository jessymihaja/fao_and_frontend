import { useEffect, useState } from 'react'
import { publicApi } from '@/api/index'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import type { Faq } from '@/types'

export function FaqPage() {
  const [faqs, setFaqs] = useState<Faq[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('')
  const [openId, setOpenId] = useState<number | null>(null)

  useEffect(() => {
    publicApi.faqs({ search: search || undefined, category: activeCategory || undefined })
      .then(r => { setFaqs(r.data.faqs ?? []); setCategories(r.data.categories ?? []) })
  }, [search, activeCategory])

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-100 mb-2">Questions Fréquentes</h1>
      <p className="text-slate-500 mb-8">Trouvez rapidement des réponses sur le GCF, l'AND et les procédures de financement climatique.</p>

      <Input placeholder="🔍 Rechercher dans la FAQ..." value={search} onChange={e => setSearch(e.target.value)} className="mb-5" />

      <div className="flex gap-2 flex-wrap mb-6">
        <button onClick={() => setActiveCategory('')} className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${!activeCategory ? 'bg-blue-600 text-white border-transparent' : 'text-slate-400 border-white/15 hover:border-white/30'}`}>Toutes</button>
        {categories.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat === activeCategory ? '' : cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${activeCategory === cat ? 'bg-blue-600 text-white border-transparent' : 'text-slate-400 border-white/15 hover:border-white/30'}`}>{cat}</button>
        ))}
      </div>

      <div className="space-y-3">
        {faqs.map(faq => (
          <Card key={faq.id} className="!py-3 !px-4 cursor-pointer" onClick={() => setOpenId(openId === faq.id ? null : faq.id)}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="blue">{faq.category}</Badge>
                </div>
                <p className="text-sm font-medium text-slate-200">{faq.question}</p>
                {openId === faq.id && (
                  <p className="text-sm text-slate-400 mt-3 leading-relaxed border-t border-white/[0.06] pt-3">{faq.answer}</p>
                )}
              </div>
              <span className="text-slate-500 text-lg flex-shrink-0 mt-0.5">{openId === faq.id ? '−' : '+'}</span>
            </div>
          </Card>
        ))}
        {!faqs.length && <p className="text-slate-600 text-sm text-center py-10">Aucun résultat pour votre recherche.</p>}
      </div>
    </div>
  )
}
