import { useState } from 'react'
import { MapPin, Clock, Plus, MessageCircle } from 'lucide-react'

// ─── Données par défaut ──────────────────────────────────────────────────────

const ANNONCES_INIT = [
  {
    id: 1,
    poste: 'Serveur / Serveuse',
    entreprise: 'Brasserie des Alliés',
    quartier: 'Centre-ville',
    salaire: '12€/h',
    cat: 'Restauration',
    tel: '0612345678',
  },
  {
    id: 2,
    poste: 'Livreur vélo',
    entreprise: 'FoodRun42',
    quartier: 'Montplaisir',
    salaire: '11€/h + tips',
    cat: 'Livraison',
    tel: '0698765432',
  },
  {
    id: 3,
    poste: 'Vendeur(se) boutique',
    entreprise: 'Mode & Co',
    quartier: 'Tarentaize',
    salaire: '11.65€/h',
    cat: 'Vente',
    tel: '0677112233',
  },
]

const CATEGORIES = ['Tout', 'Restauration', 'Livraison', 'Vente', 'Manutention']

const CAT_COLORS = {
  Restauration: { dot: 'bg-orange-400', label: 'text-orange-500' },
  Livraison:    { dot: 'bg-blue-400',   label: 'text-blue-500'   },
  Vente:        { dot: 'bg-purple-400', label: 'text-purple-500' },
  Manutention:  { dot: 'bg-amber-400',  label: 'text-amber-500'  },
  Autre:        { dot: 'bg-green-700',  label: 'text-green-700'  },
}

// ─── Sous-composants ─────────────────────────────────────────────────────────

function Header() {
  return (
    <header className="bg-white border-b border-green-100 px-5 py-3.5 flex justify-between items-center sticky top-0 z-10">
      <span className="font-display font-extrabold text-2xl text-green-700 tracking-tight">
        Green<span className="text-green-400">Job</span>
      </span>
      <button className="bg-green-700 text-white px-4 py-2 rounded-full text-sm font-medium active:bg-green-800 transition-colors">
        Connexion
      </button>
    </header>
  )
}

function Hero() {
  return (
    <section className="bg-gradient-to-br from-green-700 via-green-600 to-green-500 px-5 py-9 relative overflow-hidden">
      {/* Cercles décoratifs */}
      <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-white/5" />
      <div className="absolute -left-5 -bottom-10 w-32 h-32 rounded-full bg-white/5" />

      <h1 className="font-display font-extrabold text-[26px] text-white leading-tight mb-2.5 relative">
        Trouve ton prochain biff<br />à Saint-É 💚
      </h1>
      <p className="text-green-200 text-[14px] leading-relaxed relative">
        Les meilleures missions étudiantes locales,<br />
        postule en 30 secondes.
      </p>
    </section>
  )
}

function Filters({ active, onChange }) {
  return (
    <div className="flex gap-2 px-4 py-3.5 overflow-x-auto no-scrollbar bg-white border-b border-green-50">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`
            px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap border transition-colors
            ${active === cat
              ? 'bg-green-700 text-white border-green-700'
              : 'bg-green-50 text-green-700 border-green-200 active:bg-green-100'}
          `}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

function FormulaireAnnonce({ onAjouter }) {
  const [form, setForm] = useState({ poste: '', entreprise: '', quartier: '', salaire: '', cat: '' })
  const [erreur, setErreur] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = () => {
    if (!form.poste.trim() || !form.entreprise.trim()) {
      setErreur(true)
      return
    }
    setErreur(false)
    onAjouter({
      id: Date.now(),
      poste: form.poste.trim(),
      entreprise: form.entreprise.trim(),
      quartier: form.quartier.trim() || 'Saint-Étienne',
      salaire: form.salaire.trim() || 'À définir',
      cat: form.cat.trim() || 'Autre',
      tel: '0600000000',
      isNew: true,
    })
    setForm({ poste: '', entreprise: '', quartier: '', salaire: '', cat: '' })
  }

  const inputClass =
    'border border-green-200 rounded-xl px-3 py-2.5 text-sm font-sans w-full outline-none focus:border-green-600 transition-colors bg-white placeholder:text-gray-300'

  return (
    <section className="px-4 py-5 border-b-8 border-green-50 bg-white">
      <h2 className="font-display font-bold text-green-700 text-base mb-3.5">
        Poster une annonce
      </h2>

      <div className="grid grid-cols-2 gap-2.5 mb-2.5">
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-400 font-medium uppercase tracking-wide">Poste *</label>
          <input className={inputClass} placeholder="Ex: Serveur" value={form.poste} onChange={set('poste')} />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-400 font-medium uppercase tracking-wide">Entreprise *</label>
          <input className={inputClass} placeholder="Ex: Le Zinc" value={form.entreprise} onChange={set('entreprise')} />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-400 font-medium uppercase tracking-wide">Quartier</label>
          <input className={inputClass} placeholder="Ex: Bellevue" value={form.quartier} onChange={set('quartier')} />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-400 font-medium uppercase tracking-wide">Salaire/h</label>
          <input className={inputClass} placeholder="Ex: 12€/h" value={form.salaire} onChange={set('salaire')} />
        </div>
        <div className="flex flex-col gap-1 col-span-2">
          <label className="text-[11px] text-gray-400 font-medium uppercase tracking-wide">Catégorie</label>
          <select className={inputClass} value={form.cat} onChange={set('cat')}>
            <option value="">Choisir...</option>
            {CATEGORIES.filter((c) => c !== 'Tout').map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {erreur && (
        <p className="text-red-500 text-[13px] mb-2.5">
          Poste et entreprise sont obligatoires.
        </p>
      )}

      <button
        onClick={handleSubmit}
        className="w-full bg-green-700 text-white py-3.5 rounded-xl text-[15px] font-bold flex items-center justify-center gap-2 active:bg-green-800 transition-colors"
      >
        <Plus size={18} />
        Publier l'annonce
      </button>
    </section>
  )
}

function CarteAnnonce({ annonce }) {
  const colors = CAT_COLORS[annonce.cat] || CAT_COLORS['Autre']

  const handlePostuler = () => {
    const msg = encodeURIComponent(
      `Bonjour ! Je postule pour le poste de ${annonce.poste} chez ${annonce.entreprise} via GreenJob. Disponible rapidement !`
    )
    const numero = annonce.tel.replace(/^0/, '33')
    window.open(`https://wa.me/${numero}?text=${msg}`, '_blank')
  }

  return (
    <div
      className={`bg-white border border-green-100 rounded-2xl p-4 shadow-sm ${
        annonce.isNew ? 'animate-slide-in' : ''
      }`}
    >
      {/* Top */}
      <div className="flex justify-between items-start mb-2.5">
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${colors.dot}`} />
            <span className={`text-[11px] font-semibold uppercase tracking-wider ${colors.label}`}>
              {annonce.cat}
            </span>
          </div>
          <p className="font-display font-bold text-[15px] text-gray-900">{annonce.poste}</p>
          <p className="text-[13px] text-gray-400 mt-0.5">{annonce.entreprise}</p>
        </div>
        <span className="bg-green-50 text-green-700 font-bold text-sm px-3 py-1.5 rounded-xl border border-green-200 whitespace-nowrap ml-2">
          {annonce.salaire}
        </span>
      </div>

      {/* Meta */}
      <div className="flex gap-2 mb-3 flex-wrap">
        <span className="flex items-center gap-1 text-[12px] text-gray-400 bg-gray-50 px-2.5 py-1 rounded-lg">
          <MapPin size={12} /> {annonce.quartier}
        </span>
        <span className="flex items-center gap-1 text-[12px] text-gray-400 bg-gray-50 px-2.5 py-1 rounded-lg">
          <Clock size={12} /> Mission flex
        </span>
      </div>

      {/* CTA WhatsApp */}
      <button
        onClick={handlePostuler}
        className="w-full bg-[#25D366] text-white py-3 rounded-xl text-[14px] font-bold flex items-center justify-center gap-2 active:bg-[#1ebe5a] transition-colors"
      >
        <MessageCircle size={18} />
        POSTULER VIA WHATSAPP
      </button>
    </div>
  )
}

// ─── App principale ───────────────────────────────────────────────────────────

export default function App() {
  const [annonces, setAnnonces] = useState(ANNONCES_INIT)
  const [filtre, setFiltre] = useState('Tout')

  const annoncesFiltered =
    filtre === 'Tout' ? annonces : annonces.filter((a) => a.cat === filtre)

  const ajouterAnnonce = (nouvelle) => {
    setAnnonces((prev) => [nouvelle, ...prev])
    setFiltre('Tout')
    // Scroll to top of feed after a tick
    setTimeout(() => {
      document.getElementById('feed-top')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  return (
    <div className="max-w-[430px] mx-auto bg-white min-h-screen shadow-xl">
      <Header />
      <Hero />
      <Filters active={filtre} onChange={setFiltre} />
      <FormulaireAnnonce onAjouter={ajouterAnnonce} />

      {/* Feed */}
      <section className="px-4 py-5">
        <div id="feed-top" className="flex justify-between items-center mb-4">
          <h2 className="font-display font-bold text-gray-900 text-base">Annonces en cours</h2>
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
            {annoncesFiltered.length} offre{annoncesFiltered.length > 1 ? 's' : ''}
          </span>
        </div>

        {annoncesFiltered.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-10">
            Aucune annonce dans cette catégorie.
          </p>
        ) : (
          <div className="flex flex-col gap-3.5">
            {annoncesFiltered.map((a) => (
              <CarteAnnonce key={a.id} annonce={a} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
