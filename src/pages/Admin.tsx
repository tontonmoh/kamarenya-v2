import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Admin() {
  const [stats, setStats] = useState({ users: 0, certified: 0, testimonials: 0 })

  useEffect(() => { loadStats() }, [])

  const loadStats = async () => {
    const { count: u } = await supabase.from('profiles').select('*', { count: 'exact', head: true })
    const { count: c } = await supabase.from('certificates').select('*', { count: 'exact', head: true })
    const { count: t } = await supabase.from('testimonials').select('*', { count: 'exact', head: true }).eq('status', 'pending')
    setStats({ users: u || 0, certified: c || 0, testimonials: t || 0 })
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-black text-kamarenya-dark mb-6">Dashboard Admin</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="text-xs font-bold text-gray-500 uppercase mb-1">Utilisateurs inscrits</div>
          <div className="text-3xl font-black text-kamarenya-green">{stats.users}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="text-xs font-bold text-gray-500 uppercase mb-1">Certifiés</div>
          <div className="text-3xl font-black text-kamarenya-gold">{stats.certified}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="text-xs font-bold text-gray-500 uppercase mb-1">Témoignages en attente</div>
          <div className="text-3xl font-black text-red-500">{stats.testimonials}</div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <h3 className="font-bold text-yellow-800 mb-2">⚠️ Section Admin simplifiée</h3>
        <p className="text-sm text-yellow-700">
          Cette vue basique affiche les stats clés. Pour la modération complète des témoignages et la gestion des ambassadeurs, utilisez directement l'interface Supabase ou complétez ce composant selon vos besoins.
        </p>
      </div>
    </div>
  )
}
