import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import PlateformeSection from "@/components/PlateformeSection";

export const metadata: Metadata = {
  title: "Outils IA pour TikTok en 2026 : sous-titres, clips et voix",
  description:
    "Sélection 2026 des meilleurs outils IA pour créateurs TikTok/Shorts/Reels : sous-titres viraux FR, découpe auto, éditeur gratuit, voix IA.",
  alternates: { canonical: "/tiktok-shorts" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Filtrio",
    title: "Outils IA pour TikTok en 2026 : sous-titres, clips et voix, Filtrio",
    description:
      "Sélection 2026 des meilleurs outils IA pour créateurs TikTok/Shorts/Reels : sous-titres viraux FR, découpe auto, éditeur gratuit, voix IA.",
    url: "/tiktok-shorts",
  },
};

export default function TikTokShortsPage() {
  return (
    <>
      <Nav />
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16">
        <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-slate-700 rounded-full px-4 py-1.5 text-xs text-slate-300 mb-8">
          <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
          Sélection TikTok / Shorts / Reels · décembre 2026
        </div>
        <h1 className="text-5xl md:text-6xl font-bold leading-[1.05] mb-6 tracking-tight">
          Outils IA pour{" "}
          <span className="text-amber-400">TikTok, Shorts et Reels</span> :
          choisir par besoin
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed mb-4 max-w-3xl">
          Le short viral a son écosystème : sous-titres stylés, découpe auto,
          voix IA, templates prêts. Voici les outils que les créateurs FR
          utilisent vraiment, sélectionnés pour cette plateforme.
        </p>
        <p className="text-slate-400 leading-relaxed max-w-3xl">
          Pas un top 10 aléatoire. Chaque outil est analysé sur 6 critères et
          vient avec une fiche complète.
        </p>
        <div className="mt-8 bg-slate-900 border border-amber-500/30 rounded-2xl p-6 max-w-3xl">
          <p className="text-slate-300 leading-relaxed">
            Tu veux comparer les outils critère par critère ? Consulte notre{" "}
            <Link
              href="/comparatifs/outils-shorts-tiktok-2026"
              className="text-amber-400 hover:underline font-semibold"
            >
              comparatif de 8 outils IA pour Shorts et TikTok
            </Link>
            .
          </p>
        </div>
      </section>

      <PlateformeSection
        plateforme="TikTok / Shorts"
        top3Slugs={["submagic", "opusclip", "elevenlabs"]}
        // Ordre : les trois du podium, puis les outils que nous avons
        // testés nous-mêmes, puis les autres.
                // Ordre : demande réelle mesurée dans la Search Console
        // (impressions par outil, export du 29/12/2026). Le podium
        // ci-dessus reste notre recommandation, indépendante du volume.
        outilsPrioritaires={[
          "submagic",
          "heygen",
          "elevenlabs",
          "capcut",
          "invideo",
          "canva",
          "opusclip",
          "runway",
          "klap",
          "kapwing",
          "gpt-video",
          "veed",
        ]}
        comparatifsPertinents={[
          {
            slug: "opusclip-vs-submagic",
            titre: "OpusClip vs Submagic",
            description:
              "Le vrai duel du short viral. Qui gagne selon ton profil.",
          },
          {
            slug: "opusclip-vs-capcut",
            titre: "OpusClip vs CapCut",
            description:
              "Spécialiste découpe IA ou éditeur gratuit polyvalent ? Verdict.",
          },
          {
            slug: "invideo-vs-pictory",
            titre: "InVideo vs Pictory",
            description:
              "Générer des vidéos courtes depuis un script ou un article.",
          },
          {
            slug: "veed-vs-kapwing",
            titre: "Veed vs Kapwing",
            description:
              "Deux éditeurs web pour solo ou équipe. Lequel choisir.",
          },
        ]}
        casUsagePertinents={[
          {
            slug: "sous-titrer-tiktok",
            titre: "Meilleur outil IA pour sous-titrer une vidéo TikTok",
            description: "Précision FR, rapidité, style viral.",
          },
          {
            slug: "submagic-ou-opusclip-shorts-fr",
            titre: "Submagic ou OpusClip pour des shorts en français",
            description: "Choix guidé en 4 questions.",
          },
          {
            slug: "sous-titres-rapides",
            titre: "Outil le plus rapide pour sous-titres automatiques",
            description: "Sous-titrer en moins de 90 secondes.",
          },
          {
            slug: "video-longue-en-shorts",
            titre:
              "Meilleur outil pour transformer une vidéo longue en shorts",
            description: "Recycler ton contenu YouTube.",
          },
        ]}
      />

      <Newsletter />
      <Footer />
    </>
  );
}
