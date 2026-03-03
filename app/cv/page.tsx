import Image from "next/image"
import Link from "next/link"

export default function Cv() {
  return (
    <main className="min-h-screen bg-black px-6 pt-32 pb-24 max-w-4xl mx-auto">

      {/* Les titres */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-5xl font-bold text-white mb-2">Curriculum Vitae</h1>
          <h2 className="text-2xl font-semibold text-emerald-400 mb-1">THOROUM NONKHAR TRICIA</h2>
          <h3 className="text-white/60 text-lg mb-1">Stage en Recherche & Développement</h3>
          <p className="text-white/40 text-sm">Besançon, France • +33 7 69 07 44 03 • nonkara.2@gmail.com</p>
        </div>

        <Image src="/exemple.jpg" alt="exemple" width={200} height={200} className="rounded-full border-2 border-emerald-400/30" />
      </div>


      <hr className="border-white/10 mb-8" />

      {/* Résumé */}
      <div className="border-l-4 border-emerald-400 pl-6 py-2 mb-12">
        <p className="text-white/60 text-base leading-relaxed italic">
          Étudiante en Master de Génie Biomédical à l'ISIFC (Université de Franche-Comté, France), avec une solide formation scientifique en mathématiques et physique. Je recherche un stage en Recherche & Développement du 6 avril au 6 juillet 2026.
        </p>
      </div>

      {/* ===== COMPÉTENCES ===== */}
      <section className="mb-12">
        <h2 className="text-emerald-400 font-semibold text-xl mb-6 flex items-center gap-3">
         Compétences
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* — Si tu veux ajouter un element juste copie colle modifie en fonction de l'element et c'est okay (le style est deja gerer avec les className donc si tu touches la c'est gate, aussi tu pourras supprimer les commentaires comme celui la des que t'auras compris le truc) — */}
          <div className="border border-white/10 rounded-xl p-4 hover:border-emerald-400/30 transition-colors duration-200">
            <p className="text-white/80 text-sm">Programmation en Python — conception et mise en œuvre d'un projet de jeu</p>
          </div>
          <div className="border border-white/10 rounded-xl p-4 hover:border-emerald-400/30 transition-colors duration-200">
            <p className="text-white/80 text-sm">Conception et modélisation d'un appareil de diagnostic dentaire à l'aide d'outils de CAO</p>
          </div>
          <div className="border border-white/10 rounded-xl p-4 hover:border-emerald-400/30 transition-colors duration-200">
            <p className="text-white/80 text-sm">Développement de systèmes basés sur Arduino — projets personnels et universitaires</p>
          </div>
          <div className="border border-white/10 rounded-xl p-4 hover:border-emerald-400/30 transition-colors duration-200">
            <p className="text-white/80 text-sm">Conception et gestion d'une base de données à l'aide de SQL</p>
          </div>
          <div className="border border-white/10 rounded-xl p-4 hover:border-emerald-400/30 transition-colors duration-200">
            <p className="text-white/80 text-sm">Application de MATLAB et Simulink à des projets d'automatisation</p>
          </div>
          <div className="border border-white/10 rounded-xl p-4 hover:border-emerald-400/30 transition-colors duration-200">
            <p className="text-white/80 text-sm">Solutions électroniques — projet récompensé au Hacking Health Besançon</p>
          </div>

        </div>
      </section>

      <hr className="border-white/10 mb-12" />

      {/* ===== EXPÉRIENCES ===== */}
      <section className="mb-12">
        <h2 className="text-emerald-400 font-semibold text-xl mb-6 flex items-center gap-3">
          Expériences professionnelles
        </h2>
        <div className="flex flex-col gap-6">

          {/* — Si tu veux ajouter un element juste copie colle modifie en fonction de l'element et c'est okay (le style est deja gerer avec les className donc si tu touches la c'est gate, aussi tu pourras supprimer les commentaires comme celui la des que t'auras compris le truc) — */}
          <div className="border border-white/10 rounded-xl p-6 hover:border-emerald-400/30 transition-colors duration-200">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-white font-bold">Stagiaire en chirurgie thoracique et cardiovasculaire</h3>
              <span className="text-emerald-400 text-sm whitespace-nowrap">En cours</span>
            </div>
            <p className="text-white/40 text-sm mb-3">CHU Besançon, France</p>
            <ul className="flex flex-col gap-1">
              <li className="text-white/60 text-sm">• Mise en place et gestion de la surveillance de la circulation extracorporelle</li>
              <li className="text-white/60 text-sm">• Préparation et vérification du matériel lié à la perfusion</li>
            </ul>
          </div>

          <div className="border border-white/10 rounded-xl p-6 hover:border-emerald-400/30 transition-colors duration-200">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-white font-bold">Stagiaire — DIXI Médical</h3>
              <span className="text-emerald-400 text-sm whitespace-nowrap">Juin — Juillet 2025</span>
            </div>
            <p className="text-white/40 text-sm mb-3">Besançon, France</p>
            <ul className="flex flex-col gap-1">
              <li className="text-white/60 text-sm">• Assistance en salle blanche pour le support du processus de fabrication de dispositifs médicaux</li>
              <li className="text-white/60 text-sm">• Contribution en qualité : préparation de documents et matériel pour un audit</li>
            </ul>
          </div>

          <div className="border border-white/10 rounded-xl p-6 hover:border-emerald-400/30 transition-colors duration-200">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-white font-bold">Stagiaire — BIP (Organisation humanitaire)</h3>
              <span className="text-emerald-400 text-sm whitespace-nowrap">Juin 2025</span>
            </div>
            <p className="text-white/40 text-sm mb-3">Meaux, France</p>
            <ul className="flex flex-col gap-1">
              <li className="text-white/60 text-sm">• Maintenance corrective sur plusieurs dispositifs médicaux</li>
              <li className="text-white/60 text-sm">• Tri et organisation de produits pour soutenir la gestion des stocks</li>
            </ul>
          </div>

        </div>
      </section>

      <hr className="border-white/10 mb-12" />

      {/* ===== FORMATIONS ===== */}
      <section className="mb-12">
        <h2 className="text-emerald-400 font-semibold text-xl mb-6 flex items-center gap-3">
          Formations
        </h2>
        <div className="flex flex-col gap-6">

          {/* — Si tu veux ajouter un element juste copie colle modifie en fonction de l'element et c'est okay (le style est deja gerer avec les className donc si tu touches la c'est gate, aussi tu pourras supprimer les commentaires comme celui la des que t'auras compris le truc) — */}
          <div className="border border-white/10 rounded-xl p-6 hover:border-emerald-400/30 transition-colors duration-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-white font-bold">Master en ingénierie biomédicale</h3>
                <p className="text-white/40 text-sm mt-1">ISIFC — Besançon, France</p>
              </div>
              <span className="text-emerald-400 text-sm whitespace-nowrap">2024 — Présent</span>
            </div>
          </div>

          <div className="border border-white/10 rounded-xl p-6 hover:border-emerald-400/30 transition-colors duration-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-white font-bold">Classes préparatoires — Maths et Physique</h3>
                <p className="text-white/40 text-sm mt-1">Institut Mariste Post-Bac — Dakar, Sénégal</p>
              </div>
              <span className="text-emerald-400 text-sm whitespace-nowrap">2022 — 2024</span>
            </div>
          </div>

          <div className="border border-white/10 rounded-xl p-6 hover:border-emerald-400/30 transition-colors duration-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-white font-bold">Baccalauréat — Sciences expérimentales</h3>
                <p className="text-white/40 text-sm mt-1">Collège Sacré-Cœur — Dakar, Sénégal</p>
              </div>
              <span className="text-emerald-400 text-sm whitespace-nowrap">2021 — 2022</span>
            </div>
          </div>

        </div>
      </section>

      <hr className="border-white/10 mb-12" />

      {/* ===== CERTIFICATIONS ===== */}
      <section className="mb-12">
        <h2 className="text-emerald-400 font-semibold text-xl mb-6 flex items-center gap-3">
          Certifications
        </h2>
        <div className="flex flex-col gap-4">

          {/* — Si tu veux ajouter un element juste copie colle modifie en fonction de l'element et c'est okay (le style est deja gerer avec les className donc si tu touches la c'est gate, aussi tu pourras supprimer les commentaires comme celui la des que t'auras compris le truc) — */}
          <div className="border border-white/10 rounded-xl p-4 hover:border-emerald-400/30 transition-colors duration-200">
            <p className="text-white/80 text-sm">Sauveteur Secouriste du Travail (SST) — Certification en cours de validité</p>
          </div>

        </div>
      </section>

      <hr className="border-white/10 mb-12" />

      {/* ===== LANGUES ===== */}
      <section>
        <h2 className="text-emerald-400 font-semibold text-xl mb-6 flex items-center gap-3">
          Langues
        </h2>
        <div className="flex flex-wrap gap-4">

          {/* — Si tu veux ajouter un element juste copie colle modifie en fonction de l'element et c'est okay (le style est deja gerer avec les className donc si tu touches la c'est gate, aussi tu pourras supprimer les commentaires comme celui la des que t'auras compris le truc) — */}
          <div className="border border-white/10 rounded-xl px-6 py-3 hover:border-emerald-400/30 transition-colors duration-200">
            <p className="text-white font-semibold text-sm">Français</p>
            <p className="text-white/40 text-xs mt-1">Courant</p>
          </div>
          <div className="border border-white/10 rounded-xl px-6 py-3 hover:border-emerald-400/30 transition-colors duration-200">
            <p className="text-white font-semibold text-sm">Anglais</p>
            <p className="text-white/40 text-xs mt-1">Courant</p>
          </div>
          <div className="border border-white/10 rounded-xl px-6 py-3 hover:border-emerald-400/30 transition-colors duration-200">
            <p className="text-white font-semibold text-sm">Espagnol</p>
            <p className="text-white/40 text-xs mt-1">Débutant</p>
          </div>

        </div>

      <hr className="border-white/10 mb-12 mt-12" />

        <Link
          href="/series"
          className="flex justify-center bg-emerald-400 hover:bg-emerald-300 text-black font-semibold px-8 py-3 rounded-full transition-colors duration-200 flex items-center gap-2">
          Découvrir mes films & Series
        </Link>

      </section>

    </main>
  )
}