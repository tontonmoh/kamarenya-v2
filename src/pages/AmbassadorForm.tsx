import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabase'

const competencesMap: Record<string, string[]> = {
  enseignant: ['Pédagogie', 'Animation groupe', 'Médiation', 'Communication jeunes'],
  avocat: ['Droit pénal', 'Plaidoyer', 'Accompagnement juridique', 'Médiation'],
  medecin: ['Santé mentale', 'Accompagnement victimes', 'Premiers soins', 'Psychologie'],
  journaliste: ['Rédaction', 'Storytelling', 'Médias sociaux', 'Production vidéo'],
  operateur: ['Finance', 'Réseautage', 'Gestion projet', 'RSE'],
  artiste: ['Slam', 'Théâtre', 'Musique', 'Design visuel'],
  etudiant: ['Mobilisation jeunes', 'Réseaux sociaux', 'Volontariat', 'Recherche'],
  fonctionnaire: ['Administration', 'Plaidoyer institutionnel', 'Coordination', 'Rapportage'],
  leader: ['Mobilisation communautaire', 'Médiation', 'Prévention', 'Accompagnement'],
  technologie: ['Développement web', 'Data analysis', 'Design UX', 'Automatisation'],
  autre: ['Compétences diverses']
}

export default function AmbassadorForm() {
  const { user, profile } = useAuth()
  const [profession, setProfession] = useState('')
  const [engagement, setEngagement] = useState('')
  const [regionAction, setRegionAction] = useState('')
  const [disponibilite, setDisponibilite] = useState('')
  const [motivation, setMotivation] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    await supabase.from('ambassadors').insert({
      user_id: user.id,
      profession,
      engagement_type: engagement,
      region_action: regionAction,
      disponibilite,
      motivation
    })
    setSubmitted(true)
  }

  if (!profile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔐</div>
          <h2 className="text-xl font-bold">Connectez-vous d'abord</h2>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">⏳</div>
        <h2 className="text-2xl font-bold text-kamarenya-green mb-2">Profil soumis !</h2>
        <p className="text-gray-600">L'Atelier Solidaire examine votre candidature. Vous serez notifié.</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-gradient-to-br from-kamarenya-green to-kamarenya-dark text-white rounded-2xl p-6 mb-8 text-center">
        <div className="inline-flex items-center gap-2 bg-kamarenya-gold/20 px-4 py-1 rounded-full text-xs font-bold text-kamarenya-gold mb-3 border border-kamarenya-gold/30">⭐ PARCOURS POST-CERTIFICATION</div>
        <h1 className="text-2xl font-black mb-2">Devenir Ambassadeur Kamarenya</h1>
        <p className="text-sm opacity-85">Tu es certifié. Ton talent peut servir la cause.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 space-y-5">
        <h3 className="font-bold text-kamarenya-dark">🎯 Déclare tes compétences</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Profession</label>
            <select required value={profession} onChange={e => setProfession(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green outline-none bg-white">
              <option value="">Choisir...</option>
              <option value="enseignant">👨‍🏫 Enseignant</option>
              <option value="avocat">⚖️ Avocat / Juriste</option>
              <option value="medecin">🩺 Médecin</option>
              <option value="journaliste">📰 Journaliste</option>
              <option value="operateur">💼 Opérateur économique</option>
              <option value="artiste">🎨 Artiste</option>
              <option value="etudiant">🎓 Étudiant</option>
              <option value="fonctionnaire">🏛️ Fonctionnaire</option>
              <option value="leader">🕌 Leader communautaire</option>
              <option value="technologie">💻 Technologie</option>
              <option value="autre">✨ Autre</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Engagement souhaité</label>
            <select required value={engagement} onChange={e => setEngagement(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green outline-none bg-white">
              <option value="">Choisir...</option>
              <option value="sensibilisateur">🗣️ Sensibilisateur</option>
              <option value="formateur">📢 Formateur Cercles</option>
              <option value="volontaire">🛡️ Volontaire VBG</option>
              <option value="soutien">💰 Soutien financier</option>
              <option value="plaidoyer">📣 Plaidoyer</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Région d'action</label>
            <select required value={regionAction} onChange={e => setRegionAction(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green outline-none bg-white">
              <option value="">Choisir...</option>
              {['Conakry','Kindia','Mamou','Labé','Kankan','Nzérékoré','Boké','Faranah'].map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Disponibilité</label>
            <select required value={disponibilite} onChange={e => setDisponibilite(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green outline-none bg-white">
              <option value="">Choisir...</option>
              <option value="quelques_heures">🕐 Quelques heures / semaine</option>
              <option value="mi_temps">🕕 Mi-temps</option>
              <option value="temps_plein">🕘 Temps plein</option>
              <option value="ponctuel">📅 Ponctuel</option>
            </select>
          </div>
        </div>

        {profession && competencesMap[profession] && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Compétences détectées</label>
            <div className="flex flex-wrap gap-2">
              {competencesMap[profession].map(c => (
                <span key={c} className="bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full border border-green-200">{c}</span>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Motivation (optionnel)</label>
          <textarea value={motivation} onChange={e => setMotivation(e.target.value)} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green outline-none resize-none" placeholder="Pourquoi voulez-vous devenir ambassadeur ?" />
        </div>

        <button type="submit" className="w-full bg-kamarenya-gold text-kamarenya-dark font-bold py-3 rounded-xl hover:bg-yellow-500 transition">Soumettre mon profil →</button>
      </form>
    </div>
  )
}
