import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await signIn(email, password)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Erreur de connexion')
    }
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 w-full max-w-sm shadow-sm">
        <h1 className="text-2xl font-black text-kamarenya-dark mb-1 text-center">Connexion</h1>
        <p className="text-gray-500 text-sm text-center mb-6">Accédez à votre espace Kamarenya</p>

        {error && <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green focus:border-transparent outline-none" placeholder="vous@email.com" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Mot de passe</label>
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-kamarenya-green focus:border-transparent outline-none" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full bg-kamarenya-green text-white font-bold py-2.5 rounded-lg hover:bg-kamarenya-light transition">Se connecter</button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Pas encore de compte ? <Link to="/register" className="text-kamarenya-green font-semibold hover:underline">S'inscrire</Link>
        </p>
      </div>
    </div>
  )
}
