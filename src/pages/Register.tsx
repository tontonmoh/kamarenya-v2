import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [prenom, setPrenom] = useState('')
  const [region, setRegion] = useState('')
  const [secteur, setSecteur] = useState('')
  const [error, setError] = useState('')
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await signUp(email, password, prenom, region, secteur)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message || "Erreur d'inscription")
    }
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-10">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 w-full max-w-md shadow-sm">
        <h1 className="text-2xl font-black text-kamarenya-dark mb-1 text-center">Créer un compte</h1>
        <p className="text-gray-500 text-sm text-center mb-6">Rejoignez la communauté Kamarenya</p>

        {error && <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Prénom</label>
            <input type="text" required value={prenom} onChange={e => setPrenom(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Mot de passe</label>
            <input type="password" required minLength={6} value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Région</label>
              <select required value={region} onChange={e => setRegion(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green outline-none bg-white">
                <option value="">Choisir...</option>
                <option>Conakry</option><option>Kindia</option><option>Mamou</option><option>Labé</option>
                <option>Kankan</option><option>Nzérékoré</option><option>Boké</option><option>Faranah</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Secteur</label>
              <select required value={secteur} onChange={e => setSecteur(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green outline-none bg-white">
                <option value="">Choisir...</option>
                <option>Étudiant</option><option>Fonctionnaire</option><option>Privé</option><option>Communautaire</option><option>Autre</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full bg-kamarenya-gold text-kamarenya-dark font-bold py-2.5 rounded-lg hover:bg-yellow-500 transition">S'inscrire</button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Déjà inscrit ? <Link to="/login" className="text-kamarenya-green font-semibold hover:underline">Se connecter</Link>
        </p>
      </div>
    </div>
  )
}
