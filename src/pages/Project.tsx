export default function Project() {
  const timeline = [
    { date: 'Août 2026', title: 'Bootcamp Créatif', desc: "Production des capsules vidéo et contenus pédagogiques.", active: true },
    { date: 'Sept 2026', title: 'Lancement Volet 2', desc: "Certification + Cercles de Parole. Premier plateau d'apprenants.", active: false },
    { date: 'Mois 12', title: 'Documentaire & Série TV', desc: "Diffusion nationale des productions audiovisuelles.", active: false },
    { date: 'Mois 23-24', title: "Évaluation d'impact", desc: "Mesure des résultats et pérennisation du programme.", active: false },
  ]

  const partners = ['MFFS', 'Min. Enseignement Sup.', 'OPROGEM', 'Secteur Privé (RSE)']

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black text-kamarenya-dark mb-2">Le Projet Kamarenya</h1>
      <p className="text-gray-500 mb-8">Pourquoi la masculinité positive maintenant ?</p>

      <div className="bg-gray-50 border-l-4 border-kamarenya-green rounded-r-xl p-6 mb-10">
        <h3 className="font-bold text-kamarenya-dark text-lg mb-2">Vision</h3>
        <p className="text-gray-600 leading-relaxed">
          Refonder le rapport aux femmes en Guinée par la prévention des VBG, la promotion du consentement et la responsabilité masculine. Un programme de 24 mois porté par L'Atelier Solidaire et le MFFS.
        </p>
      </div>

      <h3 className="font-bold text-kamarenya-dark text-lg mb-6">Timeline</h3>
      <div className="relative pl-6 border-l-2 border-gray-200 space-y-8 mb-10">
        {timeline.map((item, i) => (
          <div key={i} className="relative">
            <div className={`absolute -left-[31px] w-4 h-4 rounded-full border-2 border-white shadow ${item.active ? 'bg-kamarenya-gold' : 'bg-kamarenya-green'}`} />
            <div className="font-bold text-sm text-kamarenya-dark">{item.date} — {item.title}</div>
            <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
          </div>
        ))}
      </div>

      <h3 className="font-bold text-kamarenya-dark text-lg mb-4">Partenaires</h3>
      <div className="flex flex-wrap gap-3">
        {partners.map(p => (
          <div key={p} className="bg-white border border-gray-200 rounded-lg px-5 py-3 text-sm font-semibold text-gray-700">{p}</div>
        ))}
      </div>
    </div>
  )
}
