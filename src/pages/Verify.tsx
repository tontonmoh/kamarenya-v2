import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

interface VerifiedCert {
  certificate_number: string
  prenom: string
  secteur: string
  region: string
  issued_at: string
}

export default function Verify() {
  const { certNumber } = useParams<{ certNumber: string }>()
  const [cert, setCert] = useState<VerifiedCert | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => { verifyCertificate() }, [certNumber])

  const verifyCertificate = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('certificates')
      .select(`certificate_number, issued_at, profiles:prenom,secteur,region`)
      .eq('certificate_number', certNumber)
      .single()

    if (error || !data) {
      setError('Certificat non trouvé ou invalide.')
    } else {
      setCert(data as any)
    }
    setLoading(false)
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin h-10 w-10 border-b-2 border-kamarenya-green rounded-full" /></div>
  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="text-center">
        <div className="text-6xl mb-4">❌</div>
        <h1 className="text-2xl font-bold text-red-800 mb-2">Certificat invalide</h1>
        <p className="text-red-600">{error}</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-kamarenya-green to-kamarenya-dark p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center">
        <img src="/images/logo-green-gold.png" alt="KAMARENYA" className="h-16 mx-auto mb-4" />
        <div className="text-5xl mb-4">✅</div>
        <h1 className="text-2xl font-bold text-kamarenya-dark mb-1">Certificat vérifié</h1>
        <p className="text-xs text-gray-500 mb-6">Programme National Guinée</p>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4 text-left text-sm space-y-2">
          <div className="flex justify-between"><span className="text-gray-500">N°</span><span className="font-mono font-bold text-kamarenya-green">{cert?.certificate_number}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Prénom</span><span className="font-semibold">{cert?.prenom}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Secteur</span><span className="font-semibold">{cert?.secteur}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Région</span><span className="font-semibold">{cert?.region}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Date</span><span className="font-semibold">{new Date(cert?.issued_at || '').toLocaleDateString('fr-FR')}</span></div>
        </div>
        <p className="text-xs text-gray-400">Ce certificat est authentique et a été émis par la plateforme Kamarenya.</p>
      </div>
    </div>
  )
}
