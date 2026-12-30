import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import PlateformeSection from "@/components/PlateformeSection";

export const metadata: Metadata = {
  title: "Outils IA pour YouTube en 2026 : SEO, miniatures et Shorts",
  description:
    "Les meilleurs outils IA pour YouTube en 2026 : VidIQ, TubeBuddy, Canva, OpusClip et alternatives comparés pour le SEO, les miniatures et les Shorts.",
  alternates: { canonical: "/youtube" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Filtrio",
    title: "Outils IA pour YouTube en 2026 : SEO, miniatures et Shorts, Filtrio",
    description:
      "Les meilleurs outils IA pour YouTube en 2026 : VidIQ, TubeBuddy, Canva, OpusClip et alternatives comparés pour le SEO, les miniatures et les Shorts.",
    url: "/youtube",
  },
};

export default function YouTubePage() {
  return (
    <>
      <Nav />
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16">
        <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-slate-700 rounded-full px-4 py-1.5 text-xs text-slate-300 mb-8">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          Sélection YouTube · décembre 2026
        </div>
        <h1 className="text-5xl md:text-6xl font-bold leading-[1.05] mb-6 tracking-tight">
          Les meilleurs outils IA pour{" "}
          <span className="text-red-400">YouTube</span> en 2026
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed mb-4 max-w-3xl">
          Pour grandir sur YouTube aujourd&apos;hui, tu as besoin de 4 choses :
          optimiser ton SEO, améliorer tes miniatures, produire vite, recycler
          en shorts. Voici les outils qu&apos;on recommande sur chaque axe.
        </p>
        <p className="text-slate-400 leading-relaxed max-w-3xl">
          Pas une liste bâclée. Chaque outil est noté sur 6 critères pondérés
          et vient avec une fiche d&apos;analyse complète.
        </p>
      </section>

      <PlateformeSection
        plateforme="YouTube"
        top3Slugs={["tubebuddy", "vidiq", "opusclip"]}
        // Ordre : les trois du podium, puis les outils que nous avons
        // testés nous-mêmes, puis les autres. Un outil manipulé passe devant
        // un outil seulement documenté.
                // Ordre : demande réelle mesurée dans la Search Console
        // (impressions par outil, export du 29/12/2026). Le podium
        // ci-dessus reste notre recommandation, indépendante du volume.
        outilsPrioritaires={[
          "submagic",
          "heygen",
          "elevenlabs",
          "tubebuddy",
          "canva",
          "synthesia",
          "opusclip",
          "runway",
          "descript",
          "riverside",
          "vidiq",
          "davinci",
        ]}
        comparatifsPertinents={[
          {
            slug: "opusclip-vs-submagic",
            titre: "OpusClip vs Submagic",
            description:
              "Les deux rois du recycling en shorts depuis une vidéo YouTube longue.",
          },
          {
            slug: "opusclip-vs-capcut",
            titre: "OpusClip vs CapCut",
            description:
              "Automatiser la découpe ou éditer gratuitement ? Verdict par profil.",
          },
          {
            slug: "synthesia-vs-heygen",
            titre: "Synthesia vs HeyGen",
            description:
              "Avatars IA pour YouTubeurs faceless : corporate vs créateur moderne.",
          },
          {
            slug: "runway-vs-pika",
            titre: "Runway vs Pika",
            description: "Générer des visuels IA pour dynamiser ta chaîne.",
          },
        ]}
        casUsagePertinents={[
          {
            slug: "video-longue-en-shorts",
            titre:
              "Meilleur outil pour transformer une vidéo longue en shorts",
            description: "Automatiser l'extraction des shorts depuis ton long format.",
          },
          {
            slug: "miniatures-youtube-ia",
            titre: "Meilleur générateur de miniatures YouTube IA",
            description: "Canva, Microsoft Designer, alternatives.",
          },
          {
            slug: "podcast-enregistrement-distant",
            titre:
              "Meilleur outil pour enregistrer un podcast à distance",
            description: "Qualité studio sans studio physique.",
          },
        ]}
      />

      <Newsletter />
      <Footer />
    </>
  );
}
