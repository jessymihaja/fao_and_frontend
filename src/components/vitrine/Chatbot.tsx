import { useState, useRef, useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'          // ← ajouter
import { XMarkIcon, ChatBubbleBottomCenterTextIcon, PaperAirplaneIcon, SparklesIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
interface Message { role: 'bot' | 'user'; text: string; links?: { label: string; to: string }[] }


const faqs: { keywords: string[]; answer: string; links?: { label: string; to: string }[] }[] = [
  {
    keywords: ['gcf', 'fonds', 'vert', 'climat', "qu'est", 'quoi'],
    answer: "Le GCF (Green Climate Fund) est le principal mécanisme de financement climatique de l'ONU. L'AND Madagascar est l'Autorité Nationale Désignée qui coordonne l'accès à ce fonds pour les projets malgaches.",
  },
  {
    keywords: ['and', 'autorité', 'nationale', 'désignée'],
    answer: "L'AND (Autorité Nationale Désignée) est l'entité gouvernementale malgache mandatée pour coordonner les projets GCF. Elle est rattachée au Ministère de l'Environnement.",
  },
  {
    keywords: ['projet', 'soumettre', 'candidature', 'financement', 'accès'],
    answer: "Pour soumettre un projet GCF, vous devez être accrédité auprès du GCF. Contactez l'AND pour un accompagnement. Les projets doivent s'aligner sur le Plan National d'Adaptation (PNA) de Madagascar.",
    links: [{ label: 'Nous contacter', to: '/contact' }],
  },
  {
    keywords: ['login', 'connexion', 'compte', 'accéder', 'plateforme'],
    answer: "L'accès à la plateforme est réservé aux utilisateurs autorisés. Vous pouvez vous connecter via la page de login ou demander un accès à l'AND.",
    links: [{ label: 'Se connecter', to: '/login' }],
  },
  {
    keywords: ['budget', 'montant', 'argent', 'dollar'],
    answer: "Le GCF Madagascar gère actuellement plus de 120 millions USD répartis sur 47+ projets dans 22 régions. Le budget varie de 500K à 28M USD par projet selon la portée.",
  },
  {
    keywords: ['région', 'zone', 'carte', 'localisation', 'géographie'],
    answer: "Les projets GCF couvrent les 22 régions de Madagascar avec une concentration dans Analamanga, DIANA, Atsinanana et Atsimo-Andrefana. Consultez notre carte interactive pour les détails.",
  },
  {
    keywords: ['contact', 'email', 'téléphone', 'adresse', 'bureau'],
    answer: "Vous pouvez contacter l'AND Madagascar par email à contact@and.mg ou par téléphone au +261 20 XX XXX XX. Nos bureaux sont situés à Antananarivo.",
    links: [{ label: 'Page Contact', to: '/contact' }],
  },
  {
    keywords: ['faq', 'question', 'aide', 'help'],
    answer: "Consultez notre FAQ pour trouver des réponses aux questions les plus fréquentes sur le GCF, l'accréditation et les projets.",
    links: [{ label: 'Voir la FAQ', to: '/faq' }],
  },
]

function getFallbackReply(input: string): Message {
  const lower = input.toLowerCase()
  for (const faq of faqs) {
    if (faq.keywords.some(k => lower.includes(k))) {
      return { role: 'bot', text: faq.answer, links: faq.links }
    }
  }
  return {
    role: 'bot',
    text: "Je n'ai pas de réponse précise à cette question. Voici quelques sujets sur lesquels je peux vous aider : GCF, AND, projets, financement, régions, connexion, contact.",
    links: [
      { label: 'Consulter la FAQ', to: '/faq' },
      { label: 'Nous contacter', to: '/contact' },
    ],
  }
}

async function getAIReply(userMessage: string, history: Message[]): Promise<string> {
  const response = await fetch('/api/chatbot', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: userMessage,
      history: history.slice(-6).map(m => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.text,
      })),
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error((err as { error?: string }).error ?? `HTTP ${response.status}`)
  }

  const data: { reply?: string } = await response.json()
  if (!data.reply) throw new Error('Empty reply from server')
  return data.reply
}

const INITIAL: Message[] = [
  {
    role: 'bot',
    text: "Bonjour ! Je suis l'assistant GCF Madagascar 🌿. Comment puis-je vous aider aujourd'hui ? Posez-moi une question sur les projets, le financement ou l'AND.",
  },
]

const QUICK_QUESTIONS = [
  "Qu'est-ce que le GCF ?",
  "Comment soumettre un projet ?",
  "Quels budgets disponibles ?",
]

export function Chatbot() {
  const { chatOpen, setChatOpen, chatMessages, addChatMessage, clearChat } = useAppStore()
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const messages: Message[] = chatMessages.length ? chatMessages : INITIAL

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const send = async (text?: string) => {
    const trimmed = (text ?? input).trim()
    if (!trimmed) return

    addChatMessage({ role: 'user', text: trimmed })
    setInput('')
    setIsTyping(true)

    try {
      const aiText = await getAIReply(trimmed, messages)
      addChatMessage({ role: 'bot', text: aiText })
    } catch {
      addChatMessage(getFallbackReply(trimmed))
    } finally {
      setIsTyping(false)
    }
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center transition-all ${
          chatOpen
            ? 'bg-slate-200'
            : 'bg-gradient-to-br from-emerald-600 to-cyan-600 shadow-emerald-600/40 hover:shadow-emerald-500/50 hover:-translate-y-1'
        }`}
      >
        {chatOpen ? (
          <XMarkIcon className="w-6 h-6 text-slate-700" />
        ) : (
          <ChatBubbleBottomCenterTextIcon className="w-6 h-6 text-white" />
        )}
        {!chatOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>

      {/* Chat window */}
      {chatOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 border rounded-2xl shadow-2xl shadow-black/20 flex flex-col overflow-hidden"
          style={{ maxHeight: '560px', backgroundColor: '#ffffff', borderColor: '#e2e8f0' }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <SparklesIcon className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-bold">Assistant GCF</p>
              <p className="text-emerald-100 text-xs opacity-80">Propulsé par IA · Répond instantanément</p>
            </div>
            <button
              onClick={clearChat}
              className="text-white hover:text-emerald-100 text-xs transition-colors"
            >
              Effacer
            </button>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto p-4 space-y-3"
            style={{ minHeight: 0, maxHeight: '360px', backgroundColor: '#f8fafc' }}
          >
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-emerald-600 text-white rounded-br-sm'
                      : 'rounded-bl-sm border'
                  }`}
                  style={m.role !== 'user' ? { backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#334155' } : {}}
                >
                  <p>{m.text}</p>
                  {m.links?.map(l => (
                    <Link
                      key={l.to}
                      to={l.to}
                      className="inline-block mt-2 text-xs px-2.5 py-1 rounded-lg transition-all font-medium"
                      style={{ backgroundColor: '#f1f5f9', color: '#059669' }}
                    >
                      {l.label} →
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="border rounded-2xl rounded-bl-sm px-4 py-3" style={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0' }}>
                  <div className="flex gap-1">
                    {[0, 150, 300].map(delay => (
                      <span
                        key={delay}
                        className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Quick-question chips */}
          {messages.length <= 1 && (
            <div className="px-3 pb-2 flex gap-2 flex-wrap" style={{ backgroundColor: '#f8fafc' }}>
              {QUICK_QUESTIONS.map(q => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-xs border rounded-lg px-2.5 py-1.5 transition-all font-medium"
                  style={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#475569' }}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input row */}
          <div className="p-3 border-t" style={{ borderColor: '#e2e8f0', backgroundColor: '#ffffff' }}>
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={onKey}
                placeholder="Posez votre question..."
                className="flex-1 border rounded-xl px-3 py-2 text-sm outline-none transition-all"
                style={{ backgroundColor: '#f8fafc', borderColor: '#e2e8f0', color: '#1e293b' }}
              />
              <button
                onClick={() => send()}
                disabled={!input.trim() || isTyping}
                className="w-9 h-9 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all flex-shrink-0"
              >
                <PaperAirplaneIcon className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}