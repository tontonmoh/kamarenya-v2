import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-kamarenya-green via-kamarenya-light to-kamarenya-dark text-white overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-kamarenya-gold/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-kamarenya-gold/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-4xl mx-auto px-4 py-16 md:py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-6 border border-white/20">
          <span className="w-2 h-2 bg-kamarenya-gold rounded-full animate-pulse" />
          PROGRAMME NATIONAL — GUINÉE
        </div>

        <img src="/images/logo-white.png" alt="KAMARENYA" className="h-20 md:h-32 mx-auto mb-4 drop-shadow-lg" />
        <p className="text-kamarenya-gold font-bold text-sm md:text-base tracking-[0.2em] mb-6">L'ART D'ÊTRE UN HOMME</p>

        <img src="/images/icon-white.png" alt="Couple au mortier" className="h-32 md:h-48 mx-auto mb-6 opacity-90" />

        <p className="text-lg md:text-xl max-w-xl mx-auto mb-8 opacity-95 leading-relaxed">
          Viens renforcer tes capacités et utiliser ton talent pour promouvoir le respect, l'équité et la justice.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/mooc" className="bg-kamarenya-gold text-kamarenya-dark font-bold px-8 py-3.5 rounded-xl hover:bg-yellow-500 transition shadow-lg shadow-yellow-500/30">
            Commencer la certification →
          </Link>
          <Link to="/projet" className="bg-transparent text-white font-semibold px-8 py-3.5 rounded-xl border-2 border-white/40 hover:bg-white/10 transition">
            Découvrir le projet
          </Link>
        </div>
      </div>
    </div>
  )
}
