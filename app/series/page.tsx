import Link from "next/link"

export default function Series() {
  const films = [
    { titre: "Interstellar", annee: "2014", genre: "Science-Fiction", description: "Un chef-d'œuvre visuel et émotionnel sur l'amour et le temps.", note: 5 },
    { titre: "The Dark Knight", annee: "2008", genre: "Action / Thriller", description: "Le meilleur film de super-héros jamais réalisé.", note: 5 },
    { titre: "The Walk", annee: "2015", genre: "Drame", description: "Une expérience vertigineuse et inspirante.", note: 4 },
  ]

  const series = [
    { titre: "Breaking Bad", annee: "2008 — 2013", genre: "Drame / Thriller", description: "La transformation la plus captivante de la télévision.", note: 3 },
    { titre: "Stranger Things", annee: "2016 — 2025", genre: "Science-Fiction / Horreur", description: "Nostalgie des années 80 avec une touche surnaturelle.", note: 5 },
    { titre: "The Last of Us", annee: "2023 — Présent", genre: "Drame / Post-apocalyptique", description: "Une adaptation vidéoludique émouvante et réussie.", note: 5 },
  ]

  const Etoiles = ({ note }: { note: number }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= note ? "text-emerald-400" : "text-white/20"}>★</span>
      ))}
    </div>
  )

  const Carte = ({ titre, annee, genre, description, note }: { titre: string, annee: string, genre: string, description: string, note: number }) => (
    <div className="border border-white/10 rounded-xl p-6 flex items-start justify-between gap-4 hover:border-emerald-400/30 transition-colors duration-200">
      <div>
        <h3 className="text-white font-bold text-lg">{titre}</h3>
        <p className="text-white/40 text-sm mt-1">{annee} <span className="mx-2">•</span> {genre}</p>
        <p className="text-white/60 text-sm mt-3">{description}</p>
      </div>
      <Etoiles note={note} />
    </div>
  )

  return (
    <main className="min-h-screen bg-black px-6 pt-32 pb-24 max-w-4xl mx-auto">

      {/* Titre */}
      <h1 className="text-5xl font-bold text-white mb-4">Films & Séries</h1>
      <p className="text-white/50 text-lg mb-16">Mes coups de cœur cinématographiques, les œuvres qui m'ont marqué.</p>

      {/* Phrases d'intro */}
      <div className="mb-6 border-l-4 border-emerald-400 pl-6 py-2">
        <p className="text-white/60 text-base leading-relaxed italic max-w-2xl">
          L'intégration de cette rubrique films et séries me tenait à cœur car le cinéma a joué un rôle essentiel dans l'éducation et la forge de la personne que je suis aujourd'hui, de par ses œuvres j'ai grandi et appris, il est donc de mon devoir de vous en parler. L'integration de cette rubrique films et series me tenais a coeur car le cinema a jouer un role essentiel dans l'eduction et la forge de la personne que je suis aujourd'hui, de par ses oeuvres j'ai grandis et appris, il est donc de mon devoir de vous en parler
        </p>
      </div>

      {/* Films */}
      <div className="mb-16">
        <h2 className="text-emerald-400 font-semibold text-xl mb-6 flex items-center gap-3">
          <span>🎬</span> Films
        </h2>
        <div className="flex flex-col gap-4">
          {films.map((f, i) => <Carte key={i} {...f} />)}
        </div>
      </div>

      {/* Séries */}
      <div>
        <h2 className="text-emerald-400 font-semibold text-xl mb-6 flex items-center gap-3">
          <span>📺</span> Séries
        </h2>
        <div className="flex flex-col gap-4">
          {series.map((s, i) => <Carte key={i} {...s} />)}
        </div>
      </div>

      {/*Merci et exit*/}
      <hr className="border-white/10 my-8" />

      <Link
            href="/cv"
            className="flex justify-center border border-white/20 hover:border-white/50 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200">
            Retour au CV   
      </Link>

    </main>
  )
}