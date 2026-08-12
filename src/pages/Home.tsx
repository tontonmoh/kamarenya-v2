import { Link } from 'react-router-dom'
import Hero from '../components/Hero'

export default function Home() {
  const stats = [
    { value: '15 000', label: 'Jeunes à sensibiliser', color: 'bg-green-50 text-kamarenya-green border-green-200' },
    { value: '24', label: 'Mois de programme', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
    { value: '8', label: 'Régions couvertes', color: 'bg-green-50 text-kamarenya-green border-green-200' },
  ]

  const steps = [
    { num: 1, title: "S'inscrire & Découvrir", desc: "Crée ton compte et explore les fondamentaux de la masculinité positive.", color: 'bg-kamarenya-green' },
    { num: 2, title: 'Suivre le MOOC', desc: 'Modules vidéo, quizz interactifs et études de cas sur le consentement.', color: 'bg-kamarenya-gold' },
    { num: 3, title: 'Être certifié', desc: 'Passe le test final et reçois ton badge numérique QR vérifiable.', color: 'bg-kamarenya-green' },
  ]

  return (
    <div>
      <Hero />

      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {stats.map((s, i) => (
            <div key={i} className={`${s.color} border rounded-xl p-6 text-center`}>
              <div className="text-3xl font-black">{s.value}</div>
              <div className="text-sm font-medium mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-kamarenya-dark mb-4">Qu'est-ce que Kamarenya ?</h2>
        <p className="text-gray-600 leading-relaxed mb-8">
          Kamarenya est un programme national de refondation de la masculinité en Guinée. À travers la prévention des violences basées sur le genre (VBG), la promotion du consentement et la responsabilité masculine, nous construisons une nouvelle génération d'hommes engagés pour l'équité.
        </p>

        <div className="h-1 bg-gradient-to-r from-kamarenya-green to-kamarenya-gold rounded-full mb-8" />

        <h2 className="text-2xl font-bold text-kamarenya-dark mb-6">Parcours en 3 étapes</h2>
        <div className="space-y-4">
          {steps.map(step => (
            <div key={step.num} className="flex items-start gap-4 bg-white border border-gray-200 rounded-xl p-5">
              <div className={`${step.color} text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0`}>{step.num}</div>
              <div>
                <h3 className="font-bold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/mooc" className="inline-block bg-kamarenya-green text-white font-bold px-8 py-3 rounded-xl hover:bg-kamarenya-light transition">
            Rejoindre la communauté →
          </Link>
        </div>
      </section>
    </div>
  )
}
