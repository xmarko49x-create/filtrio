import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { JsonLd } from "@/components/JsonLd";
import {
  getBreadcrumbSchema,
  getVideoObjectSchema,
  getAudioObjectSchema,
} from "@/lib/schema";
import { AuthorByline } from "@/components/AuthorByline";
import { AuthorBio } from "@/components/AuthorBio";
import VideoTest from "@/components/VideoTest";
import AudioTest from "@/components/AudioTest";

const LAST_UPDATED = "01/01/2027";

/**
 * Tests de première main qui n'entrent PAS dans le tableau comparatif,
 * parce que l'outil ne fait pas le travail mesuré par le protocole commun
 * (une vidéo source unique, découpée et sous-titrée). Les y ranger
 * reviendrait à comparer des choses incomparables.
 */
const AUTRES_TESTS = [
  {
    slug: "heygen",
    nom: "HeyGen",
    date: "01/01/2027",
    resume:
      "Le même texte français que celui soumis à ElevenLabs, lu cette fois par un avatar vidéo, sur un compte gratuit. L'outil détecte le français tout seul et le signale par un discret « Detected », là où ElevenLabs affichait un avertissement. Les montants, la date et le rapport 16:9 passent ; la phrase à homographes échoue. La vidéo obtenue est publiée ici.",
    protocole:
      "Avatar vidéo, pas montage de clips : la source est un texte et non la vidéo commune. Plan gratuit, trois vidéos par mois, filigrane imposé et export limité à 720p. Réglages laissés par défaut, accent d'origine de l'avatar conservé.",
    video: {
      src: "/tests/2027-01-01/heygen-export-720x1280.mp4",
      poster: "/tests/2027-01-01/heygen-export-720x1280-poster.jpg",
      titre: "HeyGen, plan gratuit, réglages par défaut",
      meta: "720 × 1280 · 23 s",
      legende: (
        <>
          <strong className="text-slate-100">Testé.</strong>{" "}Le fichier
          téléchargé depuis le plan gratuit, sans retouche. Filigrane HeyGen
          incrusté. Écoute la dernière phrase : « les poules du couvent
          couvent », les deux mots sont prononcés à l&apos;identique.
        </>
      ),
    },
  },
  {
    slug: "elevenlabs",
    nom: "ElevenLabs",
    date: "30/12/2026",
    resume:
      "Un texte français de 272 caractères, bourré de pièges de prononciation, lu par la voix déjà sélectionnée. Les montants en euros, la date en chiffres, le rapport 16:9 et une phrase à homographes passent sans faute, alors que l'interface déconseillait elle-même cette voix pour du français. Écoute toi-même.",
    protocole:
      "Synthèse vocale, pas montage vidéo : la source est un texte et non la vidéo commune. Session menée depuis un compte payant, ce que la fiche indique. Ce test ne mesure donc pas ce que livre le plan gratuit.",
    audio: {
      src: "/tests/2026-12-30/elevenlabs-test-francais-max-v4.mp3",
      titre: "Le texte français lu par ElevenLabs",
      duree: "23 s · MP3 44,1 kHz mono",
      legende: (
        <>
          <strong className="text-slate-100">Testé.</strong>{" "}Le fichier exporté
          pendant la session, sans retouche. Écoute les montants en euros, la
          date « 24/08/2026 », le format « 16:9 » et la dernière phrase : « les
          poules du couvent couvent ».
        </>
      ),
    },
  },
];

export const metadata: Metadata = {
  title: "Banc d'essai : 5 outils vidéo IA testés sur le même fichier",
  description:
    "OpusClip, Submagic, CapCut, GPT-Video et Klap passés au même fichier vidéo français, réglages par défaut, comptes gratuits. Temps, format affiché, export gratuit : les résultats en un tableau.",
  alternates: { canonical: "https://www.filtrio.fr/banc-essai" },
  openGraph: {
    title: "Banc d'essai Filtrio : 5 outils vidéo IA sur le même fichier",
    description:
      "Résultats bruts de nos tests de première main, sur une vidéo source libre que tu peux retélécharger.",
    type: "article",
  },
};

/** Une ligne = un outil réellement manipulé. Aucune valeur estimée ni déduite. */
const RESULTATS = [
  {
    outil: "OpusClip",
    slug: "opusclip",
    couleur: "emerald",
    date: "21/08/2026",
    temps: "≈ 2 min 30",
    format: "9:16 vertical, recadrage automatique",
    export: "Oui, fichier livré avec filigrane",
    exportOk: true,
    erreurs: "Aucune erreur relevée sur les passages contrôlés",
  },
  {
    outil: "Submagic",
    slug: "submagic",
    couleur: "amber",
    date: "21/08/2026",
    temps: "≈ 2 min 30",
    format: "16:9, format de la source conservé",
    export: "Non, abonnement demandé à l'export",
    exportOk: false,
    erreurs: "Aucune erreur relevée sur les passages contrôlés",
  },
  {
    outil: "CapCut Desktop",
    slug: "capcut",
    couleur: "sky",
    date: "24/08/2026",
    temps: "< 1 min",
    format: "16:9, format de la source conservé",
    export: "Non avec les légendes automatiques, classées Pro",
    exportOk: false,
    erreurs: "2 erreurs visibles à l'image, non quantifiées",
  },
  {
    outil: "GPT-Video",
    slug: "gpt-video",
    couleur: "orange",
    date: "10/11/2026",
    temps: "≈ 17 s, hors envoi du fichier",
    format: "9:16 vertical, cadrage centré par défaut, suivi du visage en un clic",
    export: "Oui, fichier livré sans logo",
    exportOk: true,
    erreurs: "Aucune erreur relevée sur les passages contrôlés",
  },
  {
    outil: "Klap",
    slug: "klap",
    couleur: "indigo",
    date: "23/11/2026",
    temps: "≈ 1 min",
    format:
      "9:16 vertical, suivi du visage ; incrustation du bas de l'image tronquée",
    export: "Non, abonnement demandé à l'export",
    exportOk: false,
    erreurs: "Aucune erreur relevée sur les passages contrôlés",
  },
];

export default function BancEssaiPage() {
  // Les fichiers produits pendant les tests, déclarés pour que Google sache
  // qu'il s'agit de médias et puisse afficher une vignette dans ses résultats.
  const medias = [
    getVideoObjectSchema({
      nom: "Clip vertical produit par GPT-Video à partir d'une interview française",
      description:
        "Résultat livré par GPT-Video sans paiement, le 10 novembre 2026 : clip vertical sous-titré en français, sans filigrane, découpé dans une interview de 1 min 17 publiée sous licence CC BY.",
      cheminFichier: "/tests/2026-11-10/gpt-video-export-1080x1920.mp4",
      cheminVignette: "/tests/2026-11-10/gpt-video-export-1080x1920-poster.jpg",
      produitLe: "2026-11-10",
      dureeSecondes: 10,
      pageUrl: "/banc-essai",
    }),
    getVideoObjectSchema({
      nom: "Clip vertical produit par OpusClip à partir d'une interview française",
      description:
        "Résultat livré par OpusClip sur son plan gratuit, le 21 août 2026 : clip vertical sous-titré en français, filigrane de l'outil incrusté, découpé dans une interview de 1 min 17 publiée sous licence CC BY.",
      cheminFichier: "/tests/2026-08-21/opusclip-export-720x1280.mp4",
      cheminVignette: "/tests/2026-08-21/opusclip-export-720x1280-poster.jpg",
      produitLe: "2026-08-21",
      dureeSecondes: 70,
      pageUrl: "/banc-essai",
    }),
    getVideoObjectSchema({
      nom: "Avatar vidéo produit par HeyGen lisant un texte français",
      description:
        "Résultat livré par HeyGen sur son plan gratuit, le 1er janvier 2027 : avatar vidéo lisant un texte français de 272 caractères, filigrane de l'outil incrusté, export limité à 720p.",
      cheminFichier: "/tests/2027-01-01/heygen-export-720x1280.mp4",
      cheminVignette: "/tests/2027-01-01/heygen-export-720x1280-poster.jpg",
      produitLe: "2027-01-01",
      dureeSecondes: 24,
      pageUrl: "/banc-essai",
    }),
    getAudioObjectSchema({
      nom: "Texte français lu par ElevenLabs",
      description:
        "Extrait produit par ElevenLabs le 30 décembre 2026 : 272 caractères de français contenant des montants en euros, une date en chiffres, un rapport 16:9 et une phrase à homographes, lus sans erreur repérable.",
      cheminFichier: "/tests/2026-12-30/elevenlabs-test-francais-max-v4.mp3",
      produitLe: "2026-12-30",
      dureeSecondes: 23,
      pageUrl: "/banc-essai",
    }),
  ];

  const breadcrumb = getBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Banc d'essai" },
  ]);

  return (
    <>
      <JsonLd data={[breadcrumb, ...medias]} />
      <Nav />

      {/* HERO */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-10">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-slate-300">
            Accueil
          </Link>
          <span>›</span>
          <span className="text-slate-300">Banc d&apos;essai</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-5 tracking-tight">
          Banc d&apos;essai Filtrio : 5 outils vidéo IA testés sur le même
          fichier
        </h1>
        <div className="mb-6">
          <AuthorByline
            lastCheck={LAST_UPDATED}
            subtitle="Tests de première main · Protocole public"
          />
        </div>
        <p className="text-xl text-slate-400 leading-relaxed max-w-3xl mb-6">
          Cette page rassemble les résultats bruts de nos manipulations. Elle ne
          remplace pas les tests détaillés : elle en donne le sommaire chiffré,
          et renvoie vers les preuves.
        </p>
        <div className="bg-slate-900 border-l-2 border-emerald-500 rounded-r-xl p-6 max-w-3xl">
          <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            Le résultat en une phrase
          </div>
          <p className="text-lg text-slate-100 leading-relaxed mb-3">
            Sur le même extrait français, deux outils sur cinq ont livré un
            fichier sous-titré sans paiement : OpusClip avec filigrane, et
            GPT-Video sans logo, dans le cadre d&apos;un essai limité.
          </p>
          <p className="text-sm text-slate-400 leading-relaxed mb-0">
            Submagic, CapCut et Klap ont produit le résultat à l&apos;écran mais
            ont demandé un abonnement au moment de l&apos;export.{" "}
            <a href="#resultats" className="text-emerald-400 hover:underline">
              Voir le tableau complet
            </a>
            . Cette phrase et le tableau sont librement citables avec un lien
            vers cette page.
          </p>
        </div>
      </section>

      {/* PROTOCOLE */}
      <section className="border-y border-slate-800 bg-slate-900/40">
        <div className="max-w-4xl mx-auto px-6 py-14">
          <h2 className="text-2xl font-bold mb-6 tracking-tight">
            Le protocole, en cinq lignes.
          </h2>
          <ul className="space-y-3 text-slate-300 leading-relaxed">
            <li className="flex gap-3">
              <span className="text-emerald-400 mt-0.5">·</span>
              <span>
                <strong className="text-slate-100">
                  Le même fichier source
                </strong>{" "}
                pour tous les outils : un entretien de 1 min 17 en français,
                plan fixe, 720p, sous licence libre.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-emerald-400 mt-0.5">·</span>
              <span>
                <strong className="text-slate-100">
                  Un compte gratuit de chaque côté
                </strong>
                , aucun essai payant activé, même quand il était proposé.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-emerald-400 mt-0.5">·</span>
              <span>
                <strong className="text-slate-100">
                  Les réglages par défaut
                </strong>{" "}
                et aucune retouche manuelle : ce qui est comparé, c&apos;est le
                rendu automatique. GPT-Video n&apos;a pas de réglages par
                défaut : nous avons laissé son IA les choisir.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-emerald-400 mt-0.5">·</span>
              <span>
                <strong className="text-slate-100">
                  Temps chronométré
                </strong>{" "}
                de l&apos;envoi au résultat affiché, et limites de
                l&apos;offre gratuite relevées telles qu&apos;elles
                s&apos;affichent à l&apos;écran.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-emerald-400 mt-0.5">·</span>
              <span>
                <strong className="text-slate-100">
                  Captures conservées
                </strong>
                , y compris celles que nous ne publions pas.
              </span>
            </li>
          </ul>
          <p className="text-sm text-slate-400 leading-relaxed mt-6 pt-6 border-t border-slate-800">
            <strong className="text-slate-300">
              Une précision de date qui compte.
            </strong>{" "}
            Les cinq outils ont reçu le même fichier, mais pas le même jour :
            OpusClip et Submagic ont été testés le 21 août 2026 lors d&apos;une
            même session, CapCut le 24 août 2026, GPT-Video le 10 novembre 2026
            et Klap le 23 novembre 2026. Ce n&apos;est donc pas une manipulation
            simultanée, et les offres ont pu évoluer entre deux tests.
          </p>
        </div>
      </section>

      {/* TABLEAU */}
      <section id="resultats" className="max-w-5xl mx-auto px-6 py-16 scroll-mt-24">
        <h2 className="text-3xl font-bold mb-3 tracking-tight">
          Les résultats.
        </h2>
        <p className="text-slate-400 mb-8">
          Cinq outils ont reçu le même fichier vidéo. Deux autres, HeyGen et
          ElevenLabs, ont été testés sur un protocole différent et figurent
          plus bas sur cette page.
          Le tableau s&apos;allongera à chaque nouveau test de clips, à cette
          même adresse.
        </p>

        <div className="overflow-x-auto -mx-6 px-6">
          <table className="w-full text-sm border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 pr-4 font-semibold text-slate-400">
                  Outil
                </th>
                <th className="text-left py-3 px-3 font-semibold text-slate-400">
                  Date du test
                </th>
                <th className="text-left py-3 px-3 font-semibold text-slate-400">
                  Temps de traitement
                </th>
                <th className="text-left py-3 px-3 font-semibold text-slate-400">
                  Format affiché par défaut
                </th>
                <th className="text-left py-3 px-3 font-semibold text-slate-400">
                  Export sans payer
                </th>
                <th className="text-left py-3 pl-3 font-semibold text-slate-400">
                  Erreurs de transcription
                </th>
              </tr>
            </thead>
            <tbody>
              {RESULTATS.map((r) => (
                <tr
                  key={r.slug}
                  className="border-b border-slate-800 align-top"
                >
                  <td className="py-4 pr-4">
                    <Link
                      href={`/outils/${r.slug}`}
                      className={`font-bold text-${r.couleur}-400 hover:underline`}
                    >
                      {r.outil}
                    </Link>
                  </td>
                  <td className="py-4 px-3 text-slate-400 whitespace-nowrap">
                    {r.date}
                  </td>
                  <td className="py-4 px-3 text-slate-200 whitespace-nowrap">
                    {r.temps}
                  </td>
                  <td className="py-4 px-3 text-slate-200 leading-relaxed">
                    {r.format}
                  </td>
                  <td
                    className={`py-4 px-3 leading-relaxed ${r.exportOk ? "text-emerald-400 font-medium" : "text-slate-200"}`}
                  >
                    {r.export}
                  </td>
                  <td className="py-4 pl-3 text-slate-400 leading-relaxed">
                    {r.erreurs}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold mb-3">Comment lire ce tableau</h3>
          <ul className="space-y-2 text-sm text-slate-400 leading-relaxed">
            <li>
              <strong className="text-slate-300">
                « Format affiché par défaut »
              </strong>{" "}
              désigne ce que l&apos;outil montrait à l&apos;écran après
              traitement. OpusClip et GPT-Video nous ont livré un fichier : pour
              Submagic, CapCut et Klap, c&apos;est un aperçu, pas un export.
            </li>
            <li>
              <strong className="text-slate-300">
                Le temps de GPT-Video ne compte pas l&apos;envoi du fichier.
              </strong>{" "}
              Il vient de la page de suivi de l&apos;outil (choix des réglages
              et analyse). Pour les quatre autres outils, le temps a été
              chronométré de l&apos;envoi au résultat affiché. Les deux mesures
              ne sont donc pas strictement comparables.
            </li>
            <li>
              <strong className="text-slate-300">
                « Aucune erreur relevée sur les passages contrôlés »
              </strong>{" "}
              ne signifie pas zéro erreur sur toute la vidéo. Nous n&apos;avons
              calculé aucun taux : nous signalons uniquement ce qui était
              directement lisible à l&apos;image.
            </li>
            <li>
              <strong className="text-slate-300">
                Le blocage de CapCut porte sur une fonction précise
              </strong>{" "}
              — l&apos;écran d&apos;export nomme les « légendes automatiques »
              et ne liste rien d&apos;autre. Rien n&apos;indique que
              l&apos;export soit payant en soi ; nous ne l&apos;avons pas testé
              sans cette fonction.
            </li>
          </ul>
        </div>
      </section>

      {/* LES DEUX FICHIERS LIVRÉS */}
      <section
        id="fichiers-livres"
        className="max-w-5xl mx-auto px-6 py-16 scroll-mt-24"
      >
        <h2 className="text-3xl font-bold mb-3 tracking-tight">
          Les deux fichiers obtenus sans payer.
        </h2>
        <p className="text-slate-400 leading-relaxed mb-8 max-w-3xl">
          Plutôt que de te demander de nous croire, voici ce que les deux
          outils ont réellement produit. Même vidéo de départ, aucune retouche
          de notre part, aucun montage : ce sont les fichiers tels qu&apos;ils
          sont sortis de chaque outil, le jour du test.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <VideoTest
            src="/tests/2026-11-10/gpt-video-export-1080x1920.mp4"
            poster="/tests/2026-11-10/gpt-video-export-1080x1920-poster.jpg"
            titre="GPT-Video, le 10 novembre 2026"
            meta="1080 × 1920 · 10 s"
            caption={
              <>
                <strong className="text-slate-100">Testé.</strong>{" "}Clip vertical
                sous-titré en français, mots-clés surlignés, bandeau de titre
                ajouté par l&apos;outil.{" "}
                <strong className="text-slate-100">
                  Aucun filigrane, aucun logo.
                </strong>{" "}
                Obtenu dans le cadre d&apos;un essai limité, sans paiement.
              </>
            }
          />
          <VideoTest
            src="/tests/2026-08-21/opusclip-export-720x1280.mp4"
            poster="/tests/2026-08-21/opusclip-export-720x1280-poster.jpg"
            titre="OpusClip, le 21 août 2026"
            meta="720 × 1280 · 1 min 10"
            caption={
              <>
                <strong className="text-slate-100">Testé.</strong>{" "}Clip vertical
                sous-titré en français, obtenu sur le plan gratuit et sans
                paiement.{" "}
                <strong className="text-slate-100">
                  Le filigrane de l&apos;outil est incrusté dans l&apos;image
                </strong>
                , c&apos;est la contrepartie de la gratuité.
              </>
            }
          />
        </div>
        <div className="mt-8 bg-slate-900 border border-slate-800 rounded-xl p-6">
          <p className="text-slate-300 leading-relaxed mb-0">
            <strong className="text-slate-100">
              Pour Submagic, CapCut et Klap, il n&apos;y a rien à montrer ici.
            </strong>{" "}
            Ce n&apos;est pas un oubli de notre part. Les trois ont bien
            fabriqué un résultat visible à l&apos;écran, mais ont demandé un
            abonnement au moment de le récupérer. Nous n&apos;avons donc aucun
            fichier à publier, et c&apos;est exactement ce que mesure la
            colonne « Export sans payer » du tableau ci-dessus.
          </p>
        </div>
      </section>

      {/* TESTS HORS PROTOCOLE COMMUN */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-3 tracking-tight">
          Nos autres tests de première main.
        </h2>
        <p className="text-slate-400 leading-relaxed mb-8">
          Le tableau ci-dessus compare une seule tâche : la même vidéo passée
          dans plusieurs outils de clips. D&apos;autres outils que nous avons
          manipulés font un travail différent, et les y faire figurer
          n&apos;aurait aucun sens. Ils ont leur propre protocole, et leurs
          résultats sont ici.
        </p>
        <div className="space-y-4">
          {AUTRES_TESTS.map((t) => (
            <div
              key={t.slug}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-4">
                  <h3 className="text-2xl font-bold text-slate-100">
                    {t.nom}
                  </h3>
                  <span className="text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full whitespace-nowrap">
                    Testé par Filtrio le {t.date}
                  </span>
                </div>
                <p className="text-lg text-slate-300 leading-relaxed mb-6">
                  {t.resume}
                </p>

                {/* La preuve est écoutable ici même : obliger le visiteur à
                    ouvrir la fiche pour entendre le résultat, c'est perdre la
                    moitié des gens en chemin. */}
                {t.video && (
                  <VideoTest
                    src={t.video.src}
                    poster={t.video.poster}
                    titre={t.video.titre}
                    meta={t.video.meta}
                    caption={t.video.legende}
                  />
                )}
                {t.audio && (
                  <AudioTest
                    src={t.audio.src}
                    titre={t.audio.titre}
                    duree={t.audio.duree}
                    caption={t.audio.legende}
                  />
                )}

                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  <strong className="text-slate-300">Protocole :</strong>{" "}
                  {t.protocole}
                </p>
                <Link
                  href={`/outils/${t.slug}#test`}
                  className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-6 py-3.5 rounded-xl transition"
                >
                  Lire le test complet de {t.nom} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOURCE */}
      <section className="border-y border-slate-800 bg-slate-900/40">
        <div className="max-w-4xl mx-auto px-6 py-14">
          <h2 className="text-2xl font-bold mb-4 tracking-tight">
            La vidéo source, librement téléchargeable.
          </h2>
          <p className="text-slate-300 leading-relaxed mb-4">
            Le test n&apos;a d&apos;intérêt que si tu peux le refaire. La source
            est publiée sous licence Creative Commons Attribution, donc
            téléchargeable et réutilisable par n&apos;importe qui :
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <a
              href="https://tubedu.org/videos/watch/9aba92da-0f91-44cf-9904-31a66a722413"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline font-semibold"
            >
              « Sciences ensemble », interview de Laure Turcati →
            </a>
            <p className="text-sm text-slate-400 leading-relaxed mt-3 mb-0">
              MOOC Science Ouverte (Alliance Sorbonne Université), 3 mars 2022,
              publiée sur TubEdu sous licence CC BY 4.0. Entretien de 1 min 17
              en français, plan fixe, 720p. Sous-titres français rédigés à la
              main disponibles sur la page source.
            </p>
          </div>
        </div>
      </section>

      {/* LIMITES */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6 tracking-tight">
          Ce que ce banc d&apos;essai ne prouve pas.
        </h2>
        <div className="space-y-4 text-slate-300 leading-relaxed">
          <p>
            <strong className="text-slate-100">Une seule vidéo.</strong>{" "}1 min
            17, un plan fixe, une seule voix, en français. Un plan fixe est un
            exercice facile pour un recadrage automatique : n&apos;en conclus
            rien sur des séquences avec mouvement ou plusieurs intervenants.
          </p>
          <p>
            <strong className="text-slate-100">
              Les réglages par défaut uniquement.
            </strong>{" "}
            Chaque outil propose des dizaines d&apos;options que nous
            n&apos;avons pas activées. Elles apparaissent dans les tests
            détaillés, signalées comme observées et non testées, mais elles ne
            sont pas évaluées.
          </p>
          <p>
            <strong className="text-slate-100">
              Aucun taux d&apos;erreur calculé.
            </strong>{" "}
            Les erreurs citées sont des exemples vérifiables sur les captures,
            pas une statistique. Nous ne publions aucun pourcentage de
            précision, ni le nôtre ni celui affiché par les éditeurs.
          </p>
          <p>
            <strong className="text-slate-100">
              Ces tests ne modifient aucune note déjà publiée.
            </strong>{" "}
            Les scores d&apos;OpusClip, Submagic et CapCut restent issus de
            notre analyse documentaire : une manipulation sur une vidéo ne
            suffit pas à faire bouger une grille, et nous ne l&apos;utilisons
            jamais pour justifier après coup une note déjà publiée. GPT-Video
            et Klap ont été notés pour la première fois après leur test : leur
            grille tient compte de ce test et de l&apos;analyse de leurs pages
            officielles.
          </p>
        </div>
      </section>

      {/* LIENS VERS LES PREUVES */}
      <section className="border-y border-slate-800 bg-slate-900/40">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-3 tracking-tight">
            Les tests détaillés.
          </h2>
          <p className="text-slate-400 mb-8">
            Chaque manipulation est documentée capture par capture, avec la
            distinction entre ce qui a été utilisé, ce qui a seulement été
            observé, et ce qui est payant.
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <Link
              href="/outils/opusclip"
              className="block bg-slate-950 border border-emerald-500/30 hover:border-emerald-500 rounded-xl p-6 transition"
            >
              <div className="font-bold text-emerald-400 mb-2">
                Test OpusClip →
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-0">
                Catalogue d&apos;outils, import, réglage de langue, actions sur
                le clip et rendu vertical livré. Le clip exporté est
                consultable.
              </p>
            </Link>
            <Link
              href="/outils/submagic"
              className="block bg-slate-950 border border-amber-500/30 hover:border-amber-500 rounded-xl p-6 transition"
            >
              <div className="font-bold text-amber-400 mb-2">
                Test Submagic →
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-0">
                Génération, rendu, éditeur, styles, scènes, outils d&apos;IA
                avec leur coût en crédits, audio, miniature et export.
              </p>
            </Link>
            <Link
              href="/outils/capcut"
              className="block bg-slate-950 border border-sky-500/30 hover:border-sky-500 rounded-xl p-6 transition"
            >
              <div className="font-bold text-sky-400 mb-2">
                Test CapCut Desktop →
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-0">
                Vingt-quatre captures commentées en langage simple, et le
                diamant violet qui signale les fonctions réservées au Pro.
              </p>
            </Link>
            <Link
              href="/outils/gpt-video"
              className="block bg-slate-950 border border-orange-500/30 hover:border-orange-500 rounded-xl p-6 transition"
            >
              <div className="font-bold text-orange-400 mb-2">
                Test GPT-Video →
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-0">
                Réglages choisis par l&apos;IA, clips notés et expliqués,
                cadrage sur le visage et export gratuit sans logo.
              </p>
            </Link>
            <Link
              href="/outils/klap"
              className="block bg-slate-950 border border-indigo-500/30 hover:border-indigo-500 rounded-xl p-6 transition"
            >
              <div className="font-bold text-indigo-400 mb-2">
                Test Klap →
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-0">
                Dix-neuf captures : score de viralité, édition par le texte,
                recadrage vertical, et le mur de paiement à l&apos;export.
              </p>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/comparatifs/opusclip-vs-submagic"
              className="block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-5 transition"
            >
              <div className="font-semibold text-slate-200 mb-1">
                Comparatif OpusClip vs Submagic →
              </div>
              <p className="text-sm text-slate-400 mb-0">
                Le duel complet, avec les notes éditoriales et le bloc de test.
              </p>
            </Link>
            <Link
              href="/comparatifs/submagic-vs-capcut"
              className="block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-5 transition"
            >
              <div className="font-semibold text-slate-200 mb-1">
                Comparatif Submagic vs CapCut →
              </div>
              <p className="text-sm text-slate-400 mb-0">
                Le spécialiste des sous-titres face à l&apos;éditeur complet.
              </p>
            </Link>
          </div>

          <p className="text-sm text-slate-500 mt-8">
            Notre{" "}
            <Link href="/methode" className="text-emerald-400 hover:underline">
              méthode complète
            </Link>{" "}
            détaille comment les notes éditoriales sont établies, et pourquoi un
            test isolé ne les modifie pas.
          </p>
        </div>
      </section>

      {/* MISE À JOUR */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-sm text-slate-500">
          Dernière mise à jour de cette page :{" "}
          <strong className="text-slate-300">{LAST_UPDATED}</strong>. Elle est
          complétée à chaque nouvel outil testé, à cette même adresse. Les
          données sont librement citables avec un lien vers cette page.
        </p>
      </section>

      <AuthorBio />
      <Newsletter />
      <Footer />
    </>
  );
}
