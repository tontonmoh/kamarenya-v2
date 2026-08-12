import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-kamarenya-dark text-white py-8 text-center">
        <img src="/images/logo-white.png" alt="KAMARENYA" className="h-8 mx-auto mb-3 opacity-90" />
        <p className="text-sm opacity-70 mb-4">L'Art d'être un homme — Programme national Guinée</p>
        <div className="flex gap-4 justify-center text-xs opacity-60">
          <span>Mentions légales</span>
          <span>Confidentialité</span>
          <span>Contact</span>
        </div>
        <p className="text-xs opacity-40 mt-4">© 2026 L'Atelier Solidaire — Porté par Moh</p>
      </footer>
    </div>
  )
}
