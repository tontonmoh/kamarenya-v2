import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Testimonial } from '../types/quiz'

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [filter, setFilter] = useState('all')

  useEffect(() => { loadTestimonials() }, [])

  const loadTestimonials = async () => {
    const { data } = await supabase.from('testimonials').select('*').eq('status', 'approved')
    if (data) setTestimonials(data)
  }

  const filtered = filter === 'all' ? testimonials : testimonials.filter(t => t.region === filter || t.format === filter)
  const regions = [...new Set(testimonials.map(t => t.region))]

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-black text-kamarenya-dark mb-1">Voix des Femmes</h1>
          <p className="text-gray-500 text-sm">Témoignages sur les violences basées sur le genre</p>
        </div>
        <button className="bg-kamarenya-gold text-kamarenya-dark font-bold px-4 py-2 rounded-lg text-sm hover:bg-yellow-500 transition">+ Partager mon histoire</button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => setFilter('all')} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${filter === 'all' ? 'bg-kamarenya-green text-white' : 'bg-white border border-gray-200 text-gray-600'}`}>Tous</button>
        {regions.map(r => (
          <button key={r} onClick={() => setFilter(r)} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${filter === r ? 'bg-kamarenya-green text-white' : 'bg-white border border-gray-200 text-gray-600'}`}>{r}</button>
        ))}
        <button onClick={() => setFilter('video')} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${filter === 'video' ? 'bg-kamarenya-green text-white' : 'bg-white border border-gray-200 text-gray-600'}`}>Vidéo</button>
        <button onClick={() => setFilter('audio')} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${filter === 'audio' ? 'bg-kamarenya-green text-white' : 'bg-white border border-gray-200 text-gray-600'}`}>Audio</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(t => (
          <div key={t.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className={`h-40 flex items-center justify-center text-white text-4xl ${t.format === 'video' ? 'bg-gradient-to-br from-gray-700 to-gray-900' : t.format === 'audio' ? 'bg-gradient-to-br from-purple-800 to-purple-950' : 'bg-gradient-to-br from-blue-800 to-blue-950'}`}>
              {t.format === 'video' ? '▶️' : t.format === 'audio' ? '🎧' : '🎙️'}
            </div>
            <div className="p-4">
              <div className="flex gap-2 mb-2 flex-wrap">
                <span className="bg-red-50 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded">{t.type_violence}</span>
                <span className="bg-green-50 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded">{t.region}</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                {t.format === 'anonyme' ? "Mon histoire, anonymisée, pour que d'autres ne se sentent pas seules." : "Témoignage partagé sur les VBG dans notre communauté."} — <span className="text-gray-400">{t.prenom || 'Anonyme'}</span>
              </p>
              <div className="text-[10px] text-gray-400">
                {t.format === 'anonyme' ? '🔒 Anonymisé' : t.format === 'audio' ? '🔒 Audio uniquement' : '⚠️ Contenu sensible'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
