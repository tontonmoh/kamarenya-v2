import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { to: '/', label: 'Accueil' },
    { to: '/projet', label: 'Le Projet' },
    { to: '/mooc', label: 'MOOC' },
    { to: '/temoignages', label: 'Témoignages' },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <img src="/images/icon-green-gold.png" alt="Kamarenya" className="h-10 w-auto" />
            <img src="/images/banner-green-gold.png" alt="KAMARENYA" className="h-6 w-auto hidden sm:block" />
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  isActive(link.to) ? 'text-kamarenya-green bg-green-50' : 'text-gray-600 hover:text-kamarenya-green hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <div className="flex items-center gap-2 ml-2">
                <Link to="/dashboard" className="px-4 py-2 rounded-lg text-sm font-semibold bg-kamarenya-green text-white hover:bg-kamarenya-light transition">
                  Mon Espace
                </Link>
                <button onClick={() => { signOut(); navigate('/') }} className="px-3 py-2 text-sm text-gray-500 hover:text-red-600 transition">
                  Déconnexion
                </button>
              </div>
            ) : (
              <Link to="/login" className="ml-2 px-4 py-2 rounded-lg text-sm font-semibold bg-kamarenya-gold text-kamarenya-dark hover:bg-yellow-500 transition">
                Connexion
              </Link>
            )}
          </div>

          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 px-4 py-4 space-y-2 bg-white">
          {links.map(link => (
            <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className={`block px-4 py-2 rounded-lg text-sm font-semibold ${isActive(link.to) ? 'text-kamarenya-green bg-green-50' : 'text-gray-600'}`}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block px-4 py-2 rounded-lg text-sm font-semibold bg-kamarenya-green text-white">Mon Espace</Link>
              <button onClick={() => { signOut(); navigate('/'); setMobileOpen(false) }} className="block w-full text-left px-4 py-2 text-sm text-red-600">Déconnexion</button>
            </>
          ) : (
            <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-4 py-2 rounded-lg text-sm font-semibold bg-kamarenya-gold text-kamarenya-dark">Connexion</Link>
          )}
        </div>
      )}
    </nav>
  )
}
