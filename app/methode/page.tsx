import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";

export const metadata: Metadata = {
  title: "Notre méthode sans langue de bois",
  description:
    "6 critères d'évaluation, prix vérifiés, analyse des fonctionnalités, transparence affiliation et mises à jour régulières pour comparer les outils IA vidéo.",
  alternates: { canonical: "/methode" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Filtrio",
    title: "Notre méthode sans langue de bois, Filtrio",
    description:
      "6 critères d'évaluation, prix vérifiés, analyse des fonctionnalités, transparence affiliation et mises à jour régulières pour comparer les outils IA vidéo.",
    url: "/methode",
  },
};

export default function MethodePage() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-12">
        <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-slate-700 rounded-full px-4 py-1.5 text-xs text-slate-300 mb-6">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          Dernière mise à jour · novembre 2026
        </div>
        <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-6 tracking-tight">
          Comment Filtrio évalue les outils IA.
        </h1>
        <p className="text-xl text-slate-300 leading-relaxed">
          Chaque fiche Filtrio repose sur six critères pondérés. Une partie de
          la grille est commune à tous les outils ; certains critères et leur
          poids sont adaptés à la catégorie évaluée. Les scores servent avant
          tout à comparer des outils d&apos;une même catégorie. Pas de liste
          sponsorisée. Pas de classement acheté. Le scoring est défini avant
          toute considération de commission d&apos;affiliation.
        </p>
      </section>

      {/* GRILLE 6 CRITÈRES */}
      <section className="border-y border-slate-800 bg-slate-900/40">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-10 tracking-tight">
            Le score éditorial Filtrio, en 6 critères.
          </h2>
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            {[
              [
                "Qualité en français",
                "20 %",
                "Rendu FR natif, pas traduit depuis l'anglais. Segmentation, ponctuation, accents, vocabulaire courant.",
              ],
              [
                "Rapport qualité/prix",
                "20 %",
                "Plans, limites, ce que tu obtiens pour ton budget. Positionnement par rapport aux alternatives.",
              ],
              [
                "Profondeur IA",
                "20 %",
                "Sophistication réelle des fonctionnalités IA, pas juste le buzz. Ce que l'outil fait concrètement mieux que la moyenne.",
              ],
              [
                "Interface & prise en main",
                "15 %",
                "Combien de clics avant ton premier résultat. Courbe d'apprentissage. Ergonomie au quotidien.",
              ],
              [
                "Support & confort FR",
                "15 %",
                "Documentation, ressources FR, support client, confort d'usage général pour un utilisateur français.",
              ],
              [
                "Intégrations",
                "10 %",
                "API, Zapier/Make, exports, connexions avec les autres outils de ton processus de travail.",
              ],
            ].map(([label, poids, desc]) => (
              <div
                key={label}
                className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex justify-between items-start gap-4"
              >
                <div>
                  <div className="font-semibold">{label}</div>
                  <div className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {desc}
                  </div>
                </div>
                <div className="text-emerald-400 font-bold whitespace-nowrap">
                  {poids}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTE DES DONNÉES, resserrée */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8 tracking-tight">
          D&apos;où viennent les données.
        </h2>

        <div className="space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="font-semibold text-emerald-400 mb-2">
              Ce qu&apos;on fait
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Analyse documentaire approfondie de chaque outil : pages
              officielles, pricing, changelog. Compilation des retours
              utilisateurs publics (G2, Trustpilot, Reddit, documentation
              officielle). Prise en main des plans ou essais gratuits quand ils
              existent.
            </p>
          </div>

          <div className="bg-slate-900 border border-emerald-500/30 rounded-xl p-6">
            <h3 className="font-semibold text-emerald-400 mb-2">
              Tests de première main
            </h3>
            <div className="text-slate-300 leading-relaxed space-y-3">
              <p>
                Certaines pages, clairement identifiées comme telles, reposent
                désormais sur des manipulations que nous avons réalisées
                nous-mêmes. Le protocole est toujours le même : le même fichier
                source pour tous les outils comparés, des dates de session
                clairement indiquées et le même jour lorsque c&apos;est
                possible, les paramètres par défaut et aucune retouche
                manuelle. Submagic et OpusClip ont ainsi été testés le 21 août
                2026, CapCut le 24 août 2026, GPT-Video le 10 novembre 2026 et
                Klap le 23 novembre 2026, sur le même fichier. Nous
                chronométrons le temps de traitement, relevons les limites du
                plan gratuit telles qu&apos;elles s&apos;affichent dans
                l&apos;interface, et conservons les captures d&apos;écran, dont
                celles que nous ne publions pas.
              </p>
              <p>
                Une session suit un protocole différent, et nous le signalons
                sur la page concernée : ElevenLabs le 30 décembre 2026, et
                HeyGen le 1er janvier 2027. Comme il s&apos;agit de synthèse
                vocale et d&apos;avatar vidéo, et non de montage, la source
                n&apos;est pas la vidéo commune mais un même texte français
                conçu pour concentrer les difficultés de prononciation. La
                session ElevenLabs a été menée depuis un compte payant, celle
                de HeyGen depuis un compte gratuit. Ces deux tests restent en
                dehors du tableau du banc d&apos;essai, qui compare une seule
                tâche sur un seul fichier.
              </p>
              <p>
                Chaque légende distingue trois statuts : ce qui a été utilisé
                pendant le test, ce qui a seulement été observé dans
                l&apos;interface, et ce qui est marqué payant ou consomme des
                crédits. Une fonction visible n&apos;est ni une fonction testée,
                ni une fonction gratuite.
              </p>
              <p>
                Tous les résultats sont réunis sur notre{" "}
                <Link
                  href="/banc-essai"
                  className="text-emerald-400 hover:underline"
                >
                  banc d&apos;essai
                </Link>
                . Tests publiés :{" "}
                <Link
                  href="/comparatifs/opusclip-vs-submagic"
                  className="text-emerald-400 hover:underline"
                >
                  OpusClip vs Submagic
                </Link>{" "}
                et{" "}
                <Link
                  href="/comparatifs/submagic-vs-capcut"
                  className="text-sky-400 hover:underline"
                >
                  Submagic vs CapCut
                </Link>
                , avec la visite guidée détaillée sur les fiches{" "}
                <Link
                  href="/outils/opusclip"
                  className="text-emerald-400 hover:underline"
                >
                  OpusClip
                </Link>{" "}
                et{" "}
                <Link
                  href="/outils/submagic"
                  className="text-amber-400 hover:underline"
                >
                  Submagic
                </Link>{" "}
                et{" "}
                <Link
                  href="/outils/capcut"
                  className="text-sky-400 hover:underline"
                >
                  CapCut
                </Link>
                , et les tests complets de{" "}
                <Link
                  href="/outils/gpt-video"
                  className="text-orange-400 hover:underline"
                >
                  GPT-Video
                </Link>{" "}
                et de{" "}
                <Link
                  href="/outils/klap"
                  className="text-indigo-400 hover:underline"
                >
                  Klap
                </Link>{" "}
                , d&apos;
                <Link
                  href="/outils/elevenlabs"
                  className="text-teal-400 hover:underline"
                >
                  ElevenLabs
                </Link>{" "}
                et de{" "}
                <Link
                  href="/outils/heygen"
                  className="text-cyan-400 hover:underline"
                >
                  HeyGen
                </Link>
                .
              </p>
              <p className="text-slate-400">
                Deux limites à garder en tête.{" "}
                <strong className="text-slate-200">
                  Cela ne concerne pas encore tous les outils
                </strong>{" "}
                : la majorité des fiches repose toujours sur l&apos;analyse
                documentaire décrite ci-dessus. Et{" "}
                <strong className="text-slate-200">
                  un test isolé ne modifie pas automatiquement la note
                  éditoriale
                </strong>{" "}
                : une manipulation sur une seule vidéo ne suffit pas à faire
                bouger une grille de notation, et nous ne l&apos;utilisons
                jamais pour justifier après coup une note déjà publiée. Seule
                exception : un outil noté pour la première fois après son test,
                comme GPT-Video et Klap, dont la grille tient compte de ce test
                et de l&apos;analyse de leurs pages officielles.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="font-semibold text-emerald-400 mb-2">
              Note globale et note pour un usage
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Chaque outil a une seule note globale, calculée sur les six
              critères de cette page. C&apos;est elle qui apparaît sur sa
              fiche, dans le catalogue et dans les duels. Nos pages par usage
              (par exemple transformer une vidéo longue en shorts) affichent en
              plus une note pour ce cas précis, calculée sur des critères
              propres à cet usage. Un outil peut donc avoir 8,7 de note globale
              et 9,4 pour un usage où il excelle. Les deux notes sont toujours
              affichées côte à côte pour éviter toute confusion.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="font-semibold text-emerald-400 mb-2">
              Prochaine étape
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Le protocole décrit plus haut est en place et sera étendu
              progressivement aux autres outils, puis aux autres catégories que
              les shorts et les sous-titres. Il sera également répété sur un
              outil déjà testé lorsque son produit évolue fortement, afin que la
              page reflète ce que l&apos;outil fait aujourd&apos;hui et non ce
              qu&apos;il faisait le jour du premier test.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="font-semibold text-emerald-400 mb-2">
              Ce qu&apos;on ne prétend pas faire
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Tester 30 jours chaque outil, auditer les moteurs IA à la trace,
              publier des benchmarks techniques propriétaires. Ce n&apos;est
              pas notre prétention actuelle. On livre un verdict honnête à
              partir des éléments publics à date.
            </p>
          </div>
        </div>
      </section>

      {/* TRANSPARENCE AFFILIATION */}
      <section className="border-y border-slate-800 bg-slate-900/40">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-8 tracking-tight">
            Transparence affiliation.
          </h2>
          <div className="space-y-4 text-slate-300 leading-relaxed">
            <p>
              Certains liens sur ce site sont affiliés. Si tu t&apos;inscris à
              un outil via un de nos liens, Filtrio touche une commission. Cela
              ne change jamais le classement ni les scores.
            </p>
            <p>
              Pour éviter tout conflit : le scoring est défini{" "}
              <strong className="text-slate-100">avant</strong>{" "}de regarder les
              programmes d&apos;affiliation. Un outil avec une commission
              élevée mais un score faible ne sera jamais recommandé. Un outil
              sans programme d&apos;affiliation sera recommandé s&apos;il le
              mérite.
            </p>
          </div>
        </div>
      </section>

      {/* EXEMPLES CONCRETS, nouveau bloc maillage */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8 tracking-tight">
          La méthode appliquée concrètement.
        </h2>
        <p className="text-slate-300 leading-relaxed mb-8">
          La meilleure façon de juger la grille, c&apos;est de la voir en
          action. Voici quatre exemples de pages où le scoring, les forces, les
          limites et le verdict sont déroulés en entier.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <Link
            href="/outils/submagic"
            className="group p-5 bg-slate-900 border border-slate-800 rounded-xl hover:border-emerald-500/40 transition"
          >
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">
              Fiche outil
            </div>
            <div className="font-semibold group-hover:text-emerald-400 transition">
              Submagic, l&apos;avis complet
            </div>
            <div className="text-sm text-slate-400 mt-1">
              Grille des 6 critères, plans réels, verdict par profil.
            </div>
          </Link>

          <Link
            href="/comparatifs/opusclip-vs-submagic"
            className="group p-5 bg-slate-900 border border-slate-800 rounded-xl hover:border-emerald-500/40 transition"
          >
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">
              Comparatif
            </div>
            <div className="font-semibold group-hover:text-emerald-400 transition">
              OpusClip vs Submagic
            </div>
            <div className="text-sm text-slate-400 mt-1">
              Deux outils notés sur la même grille, verdict par profil de
              créateur.
            </div>
          </Link>

          <Link
            href="/youtube"
            className="group p-5 bg-slate-900 border border-slate-800 rounded-xl hover:border-emerald-500/40 transition"
          >
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">
              Page plateforme
            </div>
            <div className="font-semibold group-hover:text-emerald-400 transition">
              Les outils pour YouTube
            </div>
            <div className="text-sm text-slate-400 mt-1">
              Classement des 12 outils les plus pertinents pour YouTubeurs.
            </div>
          </Link>

          <Link
            href="/tiktok-shorts"
            className="group p-5 bg-slate-900 border border-slate-800 rounded-xl hover:border-emerald-500/40 transition"
          >
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">
              Page plateforme
            </div>
            <div className="font-semibold group-hover:text-emerald-400 transition">
              Les outils pour TikTok / Shorts / Reels
            </div>
            <div className="text-sm text-slate-400 mt-1">
              10 outils analysés pour le format court et le rendu viral.
            </div>
          </Link>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}
