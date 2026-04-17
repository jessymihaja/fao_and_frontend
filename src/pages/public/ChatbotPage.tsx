import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

interface Msg { role: 'user' | 'bot'; text: string; time: string }

const KNOWLEDGE: [string, string][] = [
  ['gcf', 'Le Green Climate Fund (GCF) est le principal mécanisme de financement climatique international, destiné à soutenir les pays en développement dans leur transition vers des économies bas-carbone et résilientes.'],
  ['readiness', 'Le programme GCF Readiness fournit des ressources pour renforcer les capacités institutionnelles des AND et des entités accréditées, facilitant l\'accès aux financements GCF.'],
  ['and ', "L'Autorité Nationale Désignée (AND) de Madagascar est le point focal gouvernemental GCF. Elle supervise les projets, assure la conformité avec les politiques nationales et facilite l'accréditation."],
  ['concept note', 'Une Concept Note est un document de 5-10 pages décrivant l\'idée du projet : contexte climatique, objectifs, bénéficiaires visés, budget estimatif et entité d\'implémentation proposée.'],
  ['funding proposal', 'Le Funding Proposal est le document complet de demande de financement GCF. Il doit démontrer la cohérence climatique, la théorie du changement, le budget détaillé et les indicateurs de résultats.'],
  ['décaissement', 'Le taux de décaissement mesure les fonds effectivement transférés vs les engagements. Le GCF suit ce taux trimestriellement et peut prendre des mesures si le taux est insuffisant.'],
  ['accréditation', 'L\'accréditation GCF permet à une entité de soumettre des projets directement. Elle requiert de satisfaire aux normes fiduciaires, environnementales et sociales du GCF.'],
  ['adaptation', 'Les projets d\'adaptation climatique visent à réduire la vulnérabilité des communautés et écosystèmes aux impacts du changement climatique (inondations, sécheresses, montée des eaux).'],
  ['atténuation', 'Les projets d\'atténuation visent à réduire les émissions de gaz à effet de serre (énergie renouvelable, efficacité énergétique, reboisement, transport bas-carbone).'],
]

const SUGGESTIONS = [
  "Qu'est-ce que le GCF Readiness ?",
  "Comment soumettre un Concept Note ?",
  "Quel est le processus d'accréditation ?",
  "Comment calculer le taux de décaissement ?",
  "Quels projets sont éligibles au GCF ?",
]

const getReply = (q: string): string => {
  const ql = q.toLowerCase()
  for (const [key, val] of KNOWLEDGE) {
    if (ql.includes(key)) return val
  }
  return "Je suis l'assistant GCF de l'AND Madagascar. Je peux vous aider sur les projets GCF, les financements climatiques, les procédures et indicateurs. Pouvez-vous préciser votre question ?"
}

export function ChatbotPage() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'bot', text: "Bonjour ! Je suis l'assistant virtuel de la plateforme GCF AND Madagascar. Comment puis-je vous aider aujourd'hui ?", time: now() }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  function now() { return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) }

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  const send = (text?: string) => {
    const t = (text ?? input).trim()
    if (!t) return
    setMessages(m => [...m, { role: 'user', text: t, time: now() }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(m => [...m, { role: 'bot', text: getReply(t), time: now() }])
    }, 900 + Math.random() * 600)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-100 mb-2">Assistant IA GCF</h1>
      <p className="text-slate-500 mb-6">Posez vos questions sur les projets, financements, procédures GCF et indicateurs climatiques.</p>

      <div className="grid grid-cols-3 gap-5">
        {/* Chat */}
        <div className="col-span-2 bg-slate-800/60 border border-white/[0.06] rounded-xl flex flex-col" style={{ height: 520 }}>
          <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.06]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-base">🤖</div>
            <div><p className="text-sm font-semibold text-slate-200">Assistant GCF</p><p className="text-xs text-emerald-400">● En ligne</p></div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 mt-0.5 ${m.role === 'bot' ? 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white' : 'bg-gradient-to-br from-violet-600 to-blue-500 text-white'}`}>
                  {m.role === 'bot' ? '🤖' : 'Moi'}
                </div>
                <div className={`max-w-[75%] px-4 py-2.5 rounded-xl text-sm leading-relaxed ${m.role === 'bot' ? 'bg-slate-700/60 text-slate-200 rounded-tl-sm' : 'bg-blue-600/25 text-slate-200 rounded-tr-sm'}`}>
                  {m.text}
                  <p className="text-[10px] text-slate-600 mt-1 text-right">{m.time}</p>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-base">🤖</div>
                <div className="bg-slate-700/60 rounded-xl rounded-tl-sm px-4 py-3 flex gap-1 items-center">
                  {[0, 1, 2].map(i => <span key={i} className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="p-3 border-t border-white/[0.06] flex gap-2">
            <Input placeholder="Posez votre question..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} className="flex-1" />
            <Button onClick={() => send()} disabled={!input.trim()}>Envoyer</Button>
          </div>
        </div>

        {/* Suggestions */}
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Questions fréquentes</p>
          <div className="space-y-2">
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => send(s)}
                className="w-full text-left text-xs text-slate-400 bg-slate-800/40 border border-white/[0.06] rounded-lg px-3 py-2.5 hover:border-blue-500/40 hover:text-slate-200 transition-all">
                💬 {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
