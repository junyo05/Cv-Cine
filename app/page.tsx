import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center text-center px-6">
      
      {/* Badge disponibilité */}
      <div className="mb-8 flex items-center gap-2 border border-white/20 rounded-full px-4 py-2 text-sm text-white/70">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        Disponible pour de nouvelles opportunités
      </div>

      {/* Titre */}
      <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
        Bienvenue dans
      </h1>
      <h1 className="text-5xl md:text-7xl font-bold text-emerald-400 mb-8 leading-tight">
        mon univers
      </h1>

      {/* Description */}
      <p className="text-white/60 text-lg max-w-xl mb-12 leading-relaxed">
        La vie d'une femme forte marquee par son esprit indépendant et sa passion pour le cinéma. 
        Découvrez mon parcours professionnel et mes coups de cœur cinématographiques.
      </p>

      {/* Boutons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-24">
        <Link
          href="/cv"
          className="bg-emerald-400 hover:bg-emerald-300 text-black font-semibold px-8 py-3 rounded-full transition-colors duration-200 flex items-center gap-2">
          Découvrir mon CV 
        </Link>
        <Link
          href="/series"
          className="border border-white/20 hover:border-white/50 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200">
          Mes films favoris
        </Link>
      </div>

      {/* Séparateur */}
      <div className="w-full max-w-2xl h-px bg-white/10 mb-12"></div>

      {/* Stats */}
      <div className="flex flex-col sm:flex-row gap-12 text-center">
        <div>
          <p className="text-emerald-400 text-4xl font-bold">3+</p>
          <p className="text-white/50 text-sm mt-1">Années d'exp.</p>
        </div>
        {/* <div>
          <p className="text-emerald-400 text-4xl font-bold">10+</p>
          <p className="text-white/50 text-sm mt-1">Projets</p>
        </div> */}
        <div>
          <p className="text-emerald-400 text-4xl font-bold">50+</p>
          <p className="text-white/50 text-sm mt-1">Films vus</p>
        </div>
      </div>

    </main>
  )
}