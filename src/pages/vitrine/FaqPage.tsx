import { useState } from 'react'
import { Navbar } from '@/components/vitrine/Navbar'
import { Footer } from '@/components/vitrine/Footer'
import { ChevronDownIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'

const categories = [
  { id: 'all', label: 'Toutes', color: 'emerald' },
  { id: 'gcf', label: 'GCF', color: 'cyan' },
  { id: 'and', label: 'AND & Accréditation', color: 'violet' },
  { id: 'projets', label: 'Projets', color: 'emerald' },
  { id: 'financement', label: 'Financement', color: 'amber' },
  { id: 'plateforme', label: 'Plateforme', color: 'blue' },
]

const catColorMap: Record<string, string> = {
  emerald: 'bg-emerald-600 text-white shadow-emerald-600/20',
  cyan:    'bg-cyan-600 text-white shadow-cyan-600/20',
  violet:  'bg-violet-600 text-white shadow-violet-600/20',
  amber:   'bg-amber-600 text-white shadow-amber-600/20',
  blue:    'bg-blue-600 text-white shadow-blue-600/20',
}

const catBadgeMap: Record<string, string> = {
  gcf:        'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  and:        'text-violet-400 bg-violet-500/10 border-violet-500/20',
  projets:    'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  financement:'text-amber-400 bg-amber-500/10 border-amber-500/20',
  plateforme: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
}

const catLabelMap: Record<string, string> = {
  gcf:        'GCF',
  and:        'AND',
  projets:    'Projets',
  financement:'Financement',
  plateforme: 'Plateforme',
}

const faqs = [
  {
    category: 'gcf',
    question: "Qu'est-ce que le GCF (Green Climate Fund) ?",
    answer:
      "Le Fonds Vert pour le Climat (GCF) est le principal mécanisme de financement climatique des Nations Unies. Créé en 2010 lors de la COP16, il mobilise des ressources pour aider les pays en développement à réduire leurs émissions de gaz à effet de serre et à s'adapter aux impacts du changement climatique. Le GCF est doté de plusieurs dizaines de milliards de dollars et finance des projets dans plus de 130 pays.",
  },
  {
    category: 'and',
    question: "Qu'est-ce que l'AND Madagascar ?",
    answer:
      "L'Autorité Nationale Désignée (AND) est l'entité gouvernementale malgache mandatée pour coordonner l'accès de Madagascar aux ressources du GCF. Rattachée au Ministère de l'Environnement et du Développement Durable, elle joue le rôle d'interface entre le gouvernement malgache, les porteurs de projets et le secrétariat du GCF à Songdo (Corée du Sud).",
  },
  {
    category: 'projets',
    question: "Comment soumettre un projet au GCF ?",
    answer:
      "Pour accéder au financement GCF, une organisation doit être accréditée auprès du GCF (ou s'associer à une entité accréditée). Ensuite, elle soumet une Note Conceptuelle (CN) puis une Proposition de Financement (FP) en alignement avec les priorités nationales définies dans le Plan National d'Adaptation (PNA). L'AND accompagne les porteurs de projets tout au long de ce processus. Contactez-nous pour démarrer.",
  },
  {
    category: 'and',
    question: "Qui peut être accrédité auprès du GCF ?",
    answer:
      "Des entités nationales, régionales et internationales peuvent être accréditées : banques de développement, agences gouvernementales, ONGs, institutions privées. L'accréditation requiert de satisfaire à des critères stricts en matière de gestion fiduciaire, de sauvegarde environnementale et sociale, et de transparence. L'AND Madagascar peut vous orienter dans ce processus.",
  },
  {
    category: 'financement',
    question: "Quels sont les montants disponibles par projet ?",
    answer:
      "Les financements GCF varient selon la taille et la portée du projet : micro-projets (jusqu'à 10M USD), petits projets (10–50M USD), projets de taille intermédiaire (50–250M USD), grands projets (plus de 250M USD). La plupart des projets malgaches actifs se situent entre 5M et 30M USD. Le financement peut prendre la forme de dons, prêts concessionnels, garanties ou prises de participation.",
  },
  {
    category: 'projets',
    question: "Quels secteurs sont prioritaires pour Madagascar ?",
    answer:
      "Les priorités nationales pour Madagascar incluent : l'énergie renouvelable (solaire, éolien, hydroélectricité) pour les zones rurales et urbaines, l'adaptation de l'agriculture face aux sécheresses et cyclones, la gestion durable des forêts et la biodiversité, l'eau et l'assainissement dans les zones vulnérables, et la résilience des zones côtières face à la montée des eaux.",
  },
  {
    category: 'financement',
    question: "Quelle est la durée typique d'un projet GCF ?",
    answer:
      "Les projets GCF ont généralement une durée de 5 à 10 ans, comprenant une phase de conception (1–2 ans) et une phase de mise en œuvre (4–8 ans). Le processus d'approbation lui-même peut prendre 12 à 24 mois depuis la soumission de la Note Conceptuelle jusqu'à l'accord de financement. L'AND travaille activement pour accélérer ce processus pour les projets malgaches.",
  },
  {
    category: 'plateforme',
    question: "Comment accéder à la plateforme GCF Madagascar ?",
    answer:
      "La plateforme est accessible aux utilisateurs autorisés — entités gouvernementales, porteurs de projets accrédités et partenaires institutionnels. Pour demander un accès, contactez l'AND via le formulaire de contact ou à contact@and.mg. Un administrateur vous créera un compte avec les permissions appropriées à votre rôle.",
  },
  {
    category: 'plateforme',
    question: "Quelles fonctionnalités offre la plateforme ?",
    answer:
      "La plateforme permet de : suivre l'état d'avancement de tous les projets GCF à Madagascar, visualiser les données financières et les indicateurs de performance, gérer les documents et rapports liés à chaque projet, consulter les cartes interactives par région, et générer des rapports automatiques pour les soumissions au GCF.",
  },
  {
    category: 'gcf',
    question: "Quelle est la différence entre atténuation et adaptation ?",
    answer:
      "L'atténuation climatique vise à réduire les émissions de gaz à effet de serre (ex : énergies renouvelables, transport propre, reboisement). L'adaptation vise à réduire la vulnérabilité des populations et des écosystèmes aux effets du changement climatique déjà en cours (ex : agriculture résistante à la sécheresse, protection des côtes, systèmes d'alerte précoce). Le GCF finance les deux volets et Madagascar combine souvent les deux dans ses projets.",
  },
  {
    category: 'and',
    question: "Comment l'AND assure-t-elle la coordination nationale ?",
    answer:
      "L'AND organise des consultations multi-acteurs avec les ministères, les collectivités territoriales, les ONGs et le secteur privé pour identifier les priorités climatiques. Elle émet des Lettres de Non-Objection (LNO) pour les projets alignés sur les priorités nationales, et assure le suivi des projets en cours pour garantir leur conformité avec les engagements de Madagascar envers le GCF.",
  },
  {
    category: 'financement',
    question: "Y a-t-il des cofinancements obligatoires ?",
    answer:
      "Le GCF encourage mais ne rend pas obligatoire le cofinancement. Toutefois, les projets montrant un effet de levier — c'est-à-dire capable d'attirer des financements additionnels (gouvernements, banques de développement, secteur privé) — sont généralement mieux évalués. L'AFD, la Banque Mondiale, l'UE et le PNUD sont des partenaires cofinanceurs actifs à Madagascar.",
  },
]

function FaqItem({
  question,
  answer,
  category,
  index,
}: {
  question: string
  answer: string
  category: string
  index: number
}) {
  const [open, setOpen] = useState(false)
  const badge = catBadgeMap[category]
  const catLabel = catLabelMap[category]

  return (
    <div
      className={`group border rounded-2xl transition-all duration-300 overflow-hidden ${
        open
          ? 'border-emerald-500/30 bg-gradient-to-br from-emerald-950/15 to-transparent'
          : 'border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-card-hover,var(--bg-card))]'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left"
      >
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {/* index number */}
          <span className="flex-shrink-0 text-[11px] font-black text-[var(--text-muted)] opacity-40 pt-0.5 tabular-nums w-5">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span
            className={`font-semibold text-sm leading-relaxed transition-colors ${
              open ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
            }`}
          >
            {question}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0 pt-0.5">
          {/* category pill */}
          <span className={`hidden sm:inline text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wide ${badge}`}>
            {catLabel}
          </span>
          <div className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
            open
              ? 'border-emerald-500/30 bg-emerald-500/10'
              : 'border-[var(--border)] group-hover:border-[var(--border-hover)]'
          }`}>
            <ChevronDownIcon
              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                open ? 'rotate-180 text-emerald-400' : 'text-[var(--text-muted)]'
              }`}
            />
          </div>
        </div>
      </button>

      {open && (
        <div className="px-6 pb-6">
          <div className="ml-8 pl-3 border-l-2 border-emerald-500/20">
            <p className="text-[var(--text-muted)] text-sm leading-relaxed">{answer}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export function FaqPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = faqs.filter(f => {
    const matchCat = activeCategory === 'all' || f.category === activeCategory
    const matchSearch =
      !search ||
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px]" />
          <div className="absolute top-40 right-1/3 w-[300px] h-[300px] bg-emerald-500/4 rounded-full blur-[80px]" />
          <div
            className="absolute inset-0 opacity-[0.018]"
            style={{
              backgroundImage:
                'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
        </div>

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 border border-cyan-500/25 bg-cyan-500/10 px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest">FAQ</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-[var(--text-primary)] leading-[1.05] tracking-tight">
            Questions
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              fréquentes
            </span>
          </h1>
          <p className="text-[var(--text-muted)] mt-6 text-lg max-w-xl mx-auto leading-relaxed">
            Tout ce que vous devez savoir sur le GCF, l'AND Madagascar,
            les projets climatiques et l'accès aux financements.
          </p>

          {/* Search */}
          <div className="relative mt-8 max-w-lg mx-auto">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher une question…"
              className="w-full bg-[var(--bg-card)] border border-[var(--border)] focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/10 rounded-2xl pl-11 pr-10 py-3.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-placeholder)] outline-none transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[var(--border)] hover:bg-[var(--border-hover)] flex items-center justify-center transition-colors"
              >
                <XMarkIcon className="w-3 h-3 text-[var(--text-muted)]" />
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <span className="text-xs text-[var(--text-muted)]">
              <span className="font-bold text-[var(--text-primary)]">{faqs.length}</span> questions
            </span>
            <span className="w-px h-3 bg-[var(--border)]" />
            <span className="text-xs text-[var(--text-muted)]">
              <span className="font-bold text-[var(--text-primary)]">{categories.length - 1}</span> catégories
            </span>
            {search && (
              <>
                <span className="w-px h-3 bg-[var(--border)]" />
                <span className="text-xs text-cyan-400">
                  <span className="font-bold">{filtered.length}</span> résultat{filtered.length !== 1 ? 's' : ''}
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-3xl mx-auto px-6 pb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeCategory === cat.id
                  ? `${catColorMap[cat.color]} shadow-lg`
                  : 'bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)]'
              }`}
            >
              {cat.label}
              {cat.id !== 'all' && (
                <span className={`ml-1.5 text-[10px] ${activeCategory === cat.id ? 'opacity-70' : 'opacity-50'}`}>
                  {faqs.filter(f => f.category === cat.id).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* ── FAQ list ── */}
      <section className="max-w-3xl mx-auto px-6 pb-28">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-14 h-14 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center mx-auto mb-4">
              <MagnifyingGlassIcon className="w-6 h-6 text-[var(--text-muted)]" />
            </div>
            <p className="text-[var(--text-muted)] text-sm mb-4">Aucun résultat pour cette recherche.</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('all') }}
              className="text-emerald-400 text-sm hover:underline underline-offset-2 font-semibold"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((faq, i) => (
              <FaqItem
                key={i}
                index={i}
                question={faq.question}
                answer={faq.answer}
                category={faq.category}
              />
            ))}
          </div>
        )}

        {/* ── CTA card ── */}
        <div className="mt-16 relative overflow-hidden bg-[var(--bg-card)] border border-[var(--border)] rounded-3xl p-10 text-center">
          {/* background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 via-transparent to-cyan-950/10 pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            {/* icon */}
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 mb-5">
              <span className="text-xl">💬</span>
            </div>
            <p className="text-xl font-black text-[var(--text-primary)] mb-2">
              Vous n'avez pas trouvé votre réponse ?
            </p>
            <p className="text-[var(--text-muted)] text-sm mb-7 max-w-sm mx-auto leading-relaxed">
              Notre équipe est disponible pour répondre à toutes vos questions spécifiques.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-emerald-600/25 hover:shadow-emerald-500/30 hover:-translate-y-0.5 text-sm"
            >
              Contacter l'AND
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}