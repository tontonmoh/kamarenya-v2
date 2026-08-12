import { QRCodeSVG } from 'qrcode.react'
import { Certificate } from '../types/quiz'

interface Props {
  certificate: Certificate
  userName: string
  userRegion: string
  userSector: string
}

export default function CertificateBadge({ certificate, userName, userRegion, userSector }: Props) {
  const verifyUrl = `${window.location.origin}/verify/${certificate.certificate_number}`

  const handleShare = async () => {
    const text = `J'ai été certifié Kamarenya ! Vérifiez mon badge : ${verifyUrl}`
    if (navigator.share) {
      await navigator.share({ title: 'Certificat Kamarenya', text, url: verifyUrl })
    } else {
      await navigator.clipboard.writeText(text)
      alert('Lien copié !')
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-sm mx-auto border border-gray-100">
      <div className="bg-gradient-to-br from-kamarenya-green to-kamarenya-dark p-6 text-center text-white">
        <img src="/images/logo-white.png" alt="KAMARENYA" className="h-12 mx-auto mb-2" />
        <p className="text-xs opacity-80">Programme National — Guinée</p>
      </div>
      <div className="p-6">
        <div className="text-center mb-5">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Certifié</p>
          <p className="text-xl font-bold text-gray-900">{userName}</p>
          <p className="text-sm text-gray-600">{userSector} — {userRegion}</p>
        </div>
        <div className="flex justify-center mb-5">
          <div className="bg-white p-2 rounded-xl shadow border border-gray-100">
            <QRCodeSVG value={verifyUrl} size={140} level="H" includeMargin />
          </div>
        </div>
        <div className="bg-gray-50 rounded-xl p-3 mb-4 text-sm">
          <div className="flex justify-between mb-1"><span className="text-gray-500">N°</span><span className="font-mono font-bold text-kamarenya-green text-xs">{certificate.certificate_number}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Date</span><span className="font-medium">{new Date(certificate.issued_at).toLocaleDateString('fr-FR')}</span></div>
        </div>
        <div className="flex gap-3">
          <button onClick={handleShare} className="flex-1 bg-kamarenya-gold text-kamarenya-dark font-semibold py-2 rounded-xl hover:bg-yellow-500 transition text-sm">🔗 Partager</button>
        </div>
      </div>
    </div>
  )
}
