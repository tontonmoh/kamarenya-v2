import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabase'
import { Certificate } from '../types/quiz'
import CertificateBadge from '../components/CertificateBadge'

export default function Dashboard() {
  const { user, profile } = useAuth()
  const [progress, setProgress] = useState(0)
  const [certificate, setCertificate] = useState<Certificate | null>(null)

  useEffect(() => { if (user) loadData() }, [user])

  const loadData = async () => {
    const { data: pData } = await supabase.from('user_progress').select('module_id').eq('user_id', user.id)
    const { data: cData } = await supabase.from('certificates').select('*').eq('user_id', user.id).single()
    if (pData) setProgress(Math.round((pData.length / 4) * 100))
    if (cData) setCertificate(cData)
  }

  if (!profile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔐</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Connectez-vous</h2>
          <p className="text-gray-500 mb-4 text-sm">Accédez à votre progression et votre badge.</p>
          <div className="flex gap-3 justify-center">
            <Link to="/login" className="bg-kamarenya-green text-white font-semibold px-6 py-2 rounded-lg text-sm">Se connecter</Link>
            <Link to="/register" className="border-2 border-kamarenya-green text-kamarenya-green font-semibold px-6 py-2 rounded-lg text-sm">S'inscrire</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-black text-kamarenya-dark mb-6">Mon Espace</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Progression MOOC</div>
          <div className="text-3xl font-black text-kamarenya-green">{progress}%</div>
          <div className="text-xs text-gray-400 mt-1">{Math.round(progress / 25)} / 4 modules</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Badge</div>
          <div className="text-3xl font-black text-gray-300">{certificate ? '🏅' : '—'}</div>
          <div className="text-xs text-gray-400 mt-1">{certificate ? 'Certifié' : 'Test non passé'}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Inscrit depuis</div>
          <div className="text-3xl font-black text-kamarenya-dark">{new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</div>
          <div className="text-xs text-gray-400 mt-1">{new Date().getFullYear()}</div>
        </div>
      </div>

      {certificate && profile && (
        <div className="mb-8">
          <CertificateBadge certificate={certificate} userName={profile.prenom} userRegion={profile.region} userSector={profile.secteur} />
        </div>
      )}

      {!certificate && progress === 100 && (
        <div className="bg-kamarenya-gold/10 border border-kamarenya-gold/30 rounded-xl p-6 text-center">
          <p className="text-kamarenya-dark font-semibold mb-3">Vous avez terminé tous les modules !</p>
          <Link to="/mooc" className="inline-block bg-kamarenya-dark text-white font-bold px-6 py-2 rounded-lg text-sm hover:bg-gray-900 transition">Passer le test final →</Link>
        </div>
      )}
    </div>
  )
}
