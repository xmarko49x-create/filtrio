/**
 * Registre central des outils Filtrio.
 * Une seule source de vérité : nom, slug, score, couleur d'accent, tagline, lien affilié.
 * Toutes les pages (home, fiches, comparatifs, cas d'usage) consomment cette donnée.
 */

export type TailwindColor =
  | "amber"
  | "emerald"
  | "orange"
  | "sky"
  | "teal"
  | "cyan"
  | "violet"
  | "indigo"
  | "red"
  | "pink"
  | "yellow"
  | "green"
  | "fuchsia"
  | "blue"
  | "purple"
  | "rose"
  | "lime"
  | "slate";

export type OutilCategorie =
  | "shorts"
  | "seo-youtube"
  | "voix-ia"
  | "avatar-ia"
  | "long-format"
  | "editeur"
  | "generation-video"
  | "design"
  | "script-to-video";

/** Libellés lisibles des catégories pour l'UI (page /outils notamment). */
export const CATEGORIE_LABELS: Record<OutilCategorie, string> = {
  shorts: "Shorts & Clips",
  "seo-youtube": "SEO YouTube",
  "voix-ia": "Voix IA",
  "avatar-ia": "Avatars IA",
  "long-format": "Long format",
  editeur: "Éditeur vidéo",
  "generation-video": "Génération vidéo IA",
  design: "Design",
  "script-to-video": "Script-to-video",
};

export interface Outil {
  slug: string;
  name: string;
  score: number;
  color: TailwindColor;
  tagline: string;
  category: OutilCategorie;
  priceFrom?: string;
  freeTier?: string;
  affiliateLink: string;
  /** Indique si la fiche Filtrio est publiée ou en "à venir". */
  ficheAvailable: boolean;
  /** Commission affilié connue (pour tri / badge "tier 1"). */
  commission?: string;
  /**
   * Date du test de première main publié sur la fiche (JJ/MM/AAAA).
   * Absent = la fiche repose sur l'analyse documentaire, pas sur un test.
   * Sert à annoncer "Notre test" plutôt que "Notre avis" dans les cartes.
   */
  testeLe?: string;
  /** Override du <title> SEO. Sinon template "{name} : avis, prix, fonctionnalités et alternatives". */
  metaTitle?: string;
  /** Override de la meta description SEO. Sinon description générée (prix + score + tagline). */
  metaDescription?: string;
  /**
   * true = outil absent du panel de l'Observatoire des prix (page, CSV et
   * statistiques). Le panel reste figé à chaque édition ; un outil ajouté au
   * catalogue entre deux éditions rejoint l'édition suivante.
   */
  horsObservatoire?: boolean;
}

export const OUTILS: Outil[] = [
  {
    slug: "submagic",
    testeLe: "21/08/2026",
    name: "Submagic",
    score: 9.2,
    color: "amber",
    tagline: "Sous-titres viraux FR",
    category: "shorts",
    priceFrom: "À partir de 12 €/mois (annuel)",
    freeTier: "Formule gratuite limitée",
    affiliateLink: "https://submagic.co/?via=marc38",
    ficheAvailable: true,
    commission: "30% récurrent à vie",
  },
  {
    slug: "opusclip",
    testeLe: "21/08/2026",
    name: "OpusClip",
    score: 8.7,
    color: "emerald",
    tagline: "Découpe IA auto",
    category: "shorts",
    priceFrom: "À partir de 15 $/mois",
    freeTier: "Plan gratuit disponible",
    affiliateLink: "https://www.opus.pro/?via=3e1380",
    ficheAvailable: true,
    commission: "25% récurrent 1 an",
  },
  {
    slug: "tubebuddy",
    name: "TubeBuddy",
    score: 8.6,
    color: "orange",
    tagline: "A/B tests, mots-clés, optimisation chaîne",
    category: "seo-youtube",
    priceFrom: "À partir de 3,99 $/mois (paiement annuel)",
    freeTier: "Gratuit pour démarrer (sans carte bancaire)",
    affiliateLink: "#aff-tubebuddy",
    ficheAvailable: true,
    commission: "15% récurrent jusqu'à 1 an (programme actuellement fermé aux nouveaux affiliés)",
  },
  {
    slug: "canva",
    name: "Canva",
    score: 8.5,
    color: "pink",
    tagline: "Design polyvalent",
    category: "design",
    priceFrom: "À partir de 110 €/an",
    freeTier: "Plan gratuit disponible",
    affiliateLink: "#aff-canva",
    ficheAvailable: true,
  },
  {
    slug: "runway",
    name: "Runway",
    score: 8.5,
    color: "purple",
    metaTitle: "Runway : avis, prix, qualité de la vidéo IA et alternatives",
    tagline: "Création vidéo IA premium",
    category: "generation-video",
    priceFrom: "À partir de 12 $/mois",
    freeTier: "Allocation gratuite unique (125 crédits)",
    affiliateLink: "#aff-runway",
    ficheAvailable: true,
  },
  {
    slug: "descript",
    name: "Descript",
    score: 8.4,
    color: "violet",
    tagline: "Édition textuelle",
    category: "long-format",
    priceFrom: "À partir de 16 $/mois",
    freeTier: "Plan gratuit disponible",
    affiliateLink: "#aff-descript",
    ficheAvailable: true,
    commission: "15% récurrent",
  },
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    score: 8.3,
    color: "teal",
    tagline: "Voix off, doublage, clonage vocal",
    category: "voix-ia",
    priceFrom: "À partir de 6 $/mois",
    freeTier: "Plan gratuit disponible",
    affiliateLink: "https://try.elevenlabs.io/0rlozubpip1z",
    ficheAvailable: true,
    commission: "22% récurrent 12 mois",
    testeLe: "30/12/2026",
  },
  {
    slug: "davinci",
    name: "DaVinci Resolve",
    score: 8.2,
    color: "red",
    tagline: "Montage pro gratuit",
    category: "editeur",
    priceFrom: "Gratuit · Studio à 255 € en achat unique",
    freeTier: "Téléchargement gratuit sans filigrane",
    affiliateLink: "#aff-davinci",
    ficheAvailable: true,
  },
  {
    slug: "synthesia",
    name: "Synthesia",
    score: 8.2,
    color: "blue",
    tagline: "Avatars IA B2B",
    category: "avatar-ia",
    priceFrom: "À partir de 12 €/mois",
    freeTier: "Plan gratuit disponible",
    affiliateLink: "#aff-synthesia",
    ficheAvailable: true,
    commission: "25% récurrent",
  },
  {
    slug: "riverside",
    name: "Riverside",
    score: 8.1,
    color: "indigo",
    tagline: "Enregistrement distant",
    category: "long-format",
    priceFrom: "À partir de 29 €/mois",
    freeTier: "Plan gratuit disponible",
    affiliateLink: "#aff-riverside",
    ficheAvailable: true,
  },
  {
    slug: "vidiq",
    name: "VidIQ",
    score: 8.0,
    color: "sky",
    tagline: "SEO YouTube IA",
    category: "seo-youtube",
    priceFrom: "À partir de 16,58 €/mois",
    freeTier: "Plan gratuit disponible",
    affiliateLink: "https://vidiq.com/filtrio",
    ficheAvailable: true,
    commission: "15% récurrent (palier Associate, jusqu'à 25% selon volume)",
  },
  {
    slug: "heygen",
    name: "HeyGen",
    score: 8.0,
    color: "cyan",
    tagline: "Avatars IA créateurs",
    category: "avatar-ia",
    priceFrom: "À partir de 29 $/mois",
    freeTier: "Plan gratuit disponible",
    affiliateLink: "#aff-heygen",
    ficheAvailable: true,
    testeLe: "01/01/2027",
  },
  {
    slug: "capcut",
    testeLe: "24/08/2026",
    name: "CapCut",
    score: 7.8,
    color: "sky",
    tagline: "Éditeur gratuit",
    metaTitle: "CapCut Desktop : avis, test complet, prix et limites",
    metaDescription:
      "CapCut Desktop testé sur une vraie vidéo française : 24 captures commentées, fonctions gratuites et Pro, prix 2026 et sous-titres bloqués à l'export.",
    category: "editeur",
    priceFrom: "Gratuit · payant à partir de 23,99 €/mois (application Desktop, variable selon le canal)",
    freeTier: "Version gratuite disponible · essai Pro 7 jours selon l'appareil et l'éligibilité",
    affiliateLink: "#aff-capcut",
    ficheAvailable: true,
  },
  {
    slug: "veed",
    name: "Veed",
    score: 7.8,
    color: "yellow",
    tagline: "Éditeur web polyvalent",
    category: "editeur",
    priceFrom: "À partir de 11 €/mois",
    freeTier: "Plan gratuit disponible",
    affiliateLink: "#aff-veed",
    ficheAvailable: true,
  },
  {
    slug: "invideo",
    name: "InVideo",
    score: 7.7,
    color: "fuchsia",
    tagline: "Script-to-video IA",
    category: "script-to-video",
    priceFrom: "À partir de 10 $/mois",
    freeTier: "",
    affiliateLink: "#aff-invideo",
    ficheAvailable: true,
  },
  {
    slug: "kapwing",
    name: "Kapwing",
    score: 7.2,
    color: "green",
    tagline: "Collaboratif équipe",
    category: "editeur",
    priceFrom: "À partir de 16 $/mois",
    freeTier: "Plan gratuit disponible",
    affiliateLink: "#aff-kapwing",
    ficheAvailable: true,
  },
  {
    slug: "pictory",
    name: "Pictory",
    score: 7.5,
    color: "rose",
    tagline: "Script-to-video IA",
    category: "script-to-video",
    priceFrom: "À partir de 25 $/mois",
    freeTier: "Essai gratuit",
    affiliateLink: "#aff-pictory",
    ficheAvailable: true,
  },
  {
    slug: "pika",
    name: "Pika",
    score: 7.8,
    color: "lime",
    tagline: "Génération vidéo IA accessible",
    category: "generation-video",
    priceFrom: "À partir de 8 $/mois",
    freeTier: "Plan gratuit sans crédits inclus (packs payants)",
    affiliateLink: "#aff-pika",
    ficheAvailable: true,
  },
  {
    slug: "klap",
    testeLe: "23/11/2026",
    name: "Klap",
    score: 8.0,
    color: "indigo",
    tagline: "Clipper IA français, sous-titres soignés",
    category: "shorts",
    priceFrom: "À partir de 14,50 $/mois (engagement annuel)",
    freeTier: "Essai sur 1 vidéo, aperçu seulement, aucun téléchargement",
    affiliateLink: "https://klap.app?via=filtrio",
    commission: "30 % récurrent sur tous les paiements",
    ficheAvailable: true,
    // Entré au catalogue après l'édition de novembre 2026 de l'Observatoire.
    // Le panel reste figé par édition : Klap rejoindra la prochaine.
    horsObservatoire: true,
    metaTitle:
      "Klap : avis, test de l'essai gratuit, prix et limites",
    metaDescription:
      "Nous avons testé Klap le 23/11/2026 sur une vidéo française, essai gratuit : sous-titres justes, recadrage 9:16, mais aucun fichier téléchargeable sans abonnement.",
  },
  {
    slug: "gpt-video",
    testeLe: "10/11/2026",
    name: "GPT-Video",
    score: 7.8,
    color: "orange",
    tagline: "Clips expliqués par l'IA",
    category: "shorts",
    priceFrom: "À partir de 19 $/mois",
    freeTier: "Essai gratuit limité (50 crédits, 3 exports)",
    affiliateLink: "https://www.gpt-video.com/r/filtrio",
    ficheAvailable: true,
  },
];

/** Outils du panel de l'Observatoire des prix (édition en cours). */
export const OUTILS_OBSERVATOIRE: Outil[] = OUTILS.filter(
  (o) => !o.horsObservatoire,
);

export function getOutil(slug: string): Outil | undefined {
  return OUTILS.find((o) => o.slug === slug);
}

export function getOutilOrThrow(slug: string): Outil {
  const o = getOutil(slug);
  if (!o) throw new Error(`Outil inconnu : ${slug}`);
  return o;
}

/**
 * Comparateur neutre pour toutes les listes qui ne doivent PAS produire de
 * classement global : catégorie (libellé français) puis nom de l'outil.
 *
 * Raison d'être : la grille de notation comporte des axes adaptés selon la
 * catégorie, donc les scores ne sont comparables qu'entre outils d'une même
 * catégorie. Trier 18 outils toutes catégories par score produirait un
 * palmarès que la méthodologie ne permet pas de justifier.
 *
 * Fonction pure : ne modifie ni le registre OUTILS ni les objets comparés.
 * Utilisée par /observatoire-prix, /statistiques-outils-ia-video et la route
 * CSV /observatoire-prix.csv.
 */
export function compareOutilsByCategoryThenName(a: Outil, b: Outil): number {
  const byCategory = CATEGORIE_LABELS[a.category].localeCompare(
    CATEGORIE_LABELS[b.category],
    "fr",
  );
  if (byCategory !== 0) return byCategory;
  return a.name.localeCompare(b.name, "fr");
}
