import Link from 'next/link'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-black border-b border-white/10">
      
      {/* Logo Titre */}
      <Link href="/" className="text-white font-bold text-lg">
        <span className="text-emerald-400">TRICIA</span>
        <span className="text-white"> THOROUM</span>
      </Link>

      {/* Navigation */}
      <nav className="flex items-center gap-8">
        <Link href="/" className="text-white text-sm font-medium hover:text-emerald-300 transition-colors">
          Accueil
        </Link>
        <Link href="/cv" className="text-white text-sm font-medium hover:text-emerald-400 transition-colors">
          CV
        </Link>
        <Link href="/series" className="text-white text-sm font-medium hover:text-emerald-400 transition-colors">
          Films & Séries
        </Link>
         <a href="/cv-tricia.pdf"
            download
            className="border border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black font-semibold px-6 py-2 rounded-full transition-colors duration-200 text-sm"
            >
            Télécharger mon CV 
          </a>
      </nav>

    </header>
  )
}