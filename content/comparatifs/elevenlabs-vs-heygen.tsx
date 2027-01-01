import Link from "next/link";
import type { ComparatifData } from "@/components/comparatif/ComparatifLayout";

export const elevenlabsVsHeygen: ComparatifData = {
  slug: "elevenlabs-vs-heygen",
  outilAslug: "elevenlabs",
  outilBslug: "heygen",
  hero: {
    h1: "lequel choisir ?",
    tagline:
      "La réponse tient en une question : as-tu besoin d'un visage à l'écran ? Si non, ElevenLabs. Si oui, HeyGen. Prix, qualité du français, limites des plans gratuits et cas où les deux se combinent : voici de quoi trancher en deux minutes.",
    tempsLecture: 6,
    lastCheck: "06/11/2026",
    contentUpdate: "01/01/2027",
  },
  verdictRapide: {
    headline:
      "Pas de visage à l'écran : ElevenLabs. Un avatar qui parle : HeyGen.",
    paragraphs: [
      <>
        <strong className="text-teal-400">ElevenLabs</strong>{" "}fait une chose
        avec excellence : générer de la voix IA ultra-naturelle, en
        particulier en français.{" "}
        <strong className="text-cyan-400">HeyGen</strong>{" "}fait autre chose :
        générer des vidéos complètes avec un avatar qui parle, avec sync
        labiale. Tu choisis selon ton format de sortie : voix seule ou vidéo
        avec visage.
      </>,
      <>
        Si tu hésites encore, c&apos;est probablement que les deux
        t&apos;intéressent. C&apos;est un cas fréquent, et il a une réponse :
        les deux se combinent, la voix générée d&apos;un côté, l&apos;avatar
        animé dessus de l&apos;autre. Le détail du montage et son coût sont
        plus bas dans la FAQ.
      </>,
    ],
  },
  testReel: {
    intro: (
      <>
        <p>
          Les deux outils ont reçu le même texte français de 272 caractères,
          écrit pour concentrer les difficultés que les moteurs de synthèse
          ratent souvent : des montants en euros avec décimales, une date en
          chiffres, un rapport technique noté avec deux-points, et une phrase à
          homographes. ElevenLabs l&apos;a lu le 30 décembre 2026, HeyGen le
          1er janvier 2027.
        </p>
        <p>
          Une réserve à connaître avant de lire le tableau : la session
          ElevenLabs a été menée depuis un compte payant, celle de HeyGen
          depuis un compte gratuit. D&apos;après leurs pages tarifaires
          respectives, le moteur de synthèse ne change pas selon le palier ;
          ce sont les quotas, le filigrane et la définition d&apos;export qui
          changent. Les deux extraits sont publiés sur les fiches, tu peux
          juger par toi-même.
        </p>
      </>
    ),
    lignes: [
      {
        critere: "Montants en euros avec décimales",
        a: "Lus correctement",
        b: "Lus correctement",
        gagnant: "egalite",
      },
      {
        critere: "Date écrite « 24/08/2026 »",
        a: "« 24 août »",
        b: "« 24 août »",
        gagnant: "egalite",
      },
      {
        critere: "Rapport « 16:9 »",
        a: "Lu comme un rapport",
        b: "Lu comme un rapport",
        gagnant: "egalite",
      },
      {
        critere: "Homographes : « les poules du couvent couvent »",
        a: "Les deux mots distingués",
        b: "Les deux mots prononcés à l'identique",
        gagnant: "A",
      },
      {
        critere: "Traitement de la langue détectée",
        a: "Avertit et laisse décider : « Use a French voice for best results »",
        b: "Détecte et règle seul, sans le signaler autrement qu'un discret « Detected »",
        gagnant: "egalite",
      },
      {
        critere: "Accents francophones proposés",
        a: "Non visibles sur l'écran de synthèse",
        b: "France, Belgique, Canada, Suisse",
        gagnant: "B",
      },
      {
        critere: "Ce que rend le plan gratuit",
        a: "Non mesuré : session menée depuis un compte payant",
        b: "3 vidéos par mois, filigrane imposé, export limité à 720p",
        gagnant: "egalite",
      },
      {
        critere: "Durée produite pour 272 caractères",
        a: "23 s d'audio",
        b: "23 s de vidéo, générée en environ 1 minute",
        gagnant: "egalite",
      },
    ],
    verdict: (
      <>
        <p>
          Sur la lecture du français, les deux tiennent la route et se
          départagent sur un seul point : la phrase à homographes. ElevenLabs
          distingue le nom du verbe, HeyGen prononce les deux de la même façon.
          C&apos;est la difficulté qui demande de comprendre le sens plutôt que
          d&apos;appliquer une règle, et c&apos;est la seule que nous ayons
          mesurée où l&apos;un des deux échoue.
        </p>
        <p>
          Cela ne fait pas de HeyGen un mauvais outil, et ne change pas le
          choix : si tu as besoin d&apos;un visage à l&apos;écran, ElevenLabs
          ne sait pas le faire. Mais si ton texte est long et soigné, sache que
          tu relirez davantage chez HeyGen.
        </p>
        <p>
          Les deux fichiers produits sont écoutables et visibles sur les fiches{" "}
          <Link
            href="/outils/elevenlabs#test"
            className="text-teal-400 hover:underline"
          >
            ElevenLabs
          </Link>{" "}
          et{" "}
          <Link
            href="/outils/heygen#test"
            className="text-cyan-400 hover:underline"
          >
            HeyGen
          </Link>
          , ainsi que sur notre{" "}
          <Link href="/banc-essai" className="text-emerald-400 hover:underline">
            banc d&apos;essai
          </Link>
          .
        </p>
      </>
    ),
  },
  criteres: [
    {
      label: "Qualité en français",
      poids: 20,
      scoreA: 9.0,
      scoreB: 7.5,
      gagnant: "A",
    },
    {
      label: "Rapport qualité/prix",
      poids: 20,
      scoreA: 7.5,
      scoreB: 7.0,
      gagnant: "A",
    },
    {
      label: "Profondeur IA",
      poids: 20,
      scoreA: 9.5,
      scoreB: 9.0,
      gagnant: "A",
    },
    {
      label: "Avatar vidéo complet",
      poids: 15,
      scoreA: 3.0,
      scoreB: 9.3,
      gagnant: "B",
    },
    {
      label: "Support multilingue et doublage",
      poids: 15,
      scoreA: 8.5,
      scoreB: 9.2,
      gagnant: "B",
    },
    {
      label: "API et intégrations",
      poids: 10,
      scoreA: 9.0,
      scoreB: 8.5,
      gagnant: "A",
    },
  ],
  porQuiA: [
    "Tu veux juste de la voix off, sans visage à l'écran",
    "Tu produis des chaînes YouTube faceless, des audiobooks, des podcasts narrés",
    "Tu veux cloner ta voix pour gagner du temps",
    "La qualité vocale en français est critique",
    "Tu as un budget limité (Starter à 6 $/mois)",
  ],
  porQuiB: [
    "Tu veux produire du contenu vidéo avec un visage sans filmer",
    "Tu dois décliner des vidéos marketing dans plusieurs langues",
    "Tu fais de la formation, du corporate, du B2B",
    "Tu veux cloner ton visage pour scaler ta production vidéo",
    "Tu as un budget 29 $/mois minimum (ou 24 $/mois en annuel, plan Creator)",
  ],
  casUsage: [
    {
      profil: "YouTubeur faceless qui narre des vidéos éducatives",
      description:
        "Pas de visage nécessaire, juste une voix de qualité. ElevenLabs est l'option évidente, avec le meilleur rendu FR.",
      gagnant: "A",
    },
    {
      profil: "Équipe marketing qui veut une pub multilingue avec porte-parole",
      description:
        "Besoin d'un visage qui parle, déclinaison dans 5-10 langues avec sync labiale adaptée à chaque langue. HeyGen est taillé pour ça.",
      gagnant: "B",
    },
    {
      profil: "Auteur qui produit des audiobooks",
      description:
        "Long format narré sans vidéo. ElevenLabs pour la qualité vocale FR et le modèle au caractère plus adapté au volume texte.",
      gagnant: "A",
    },
    {
      profil: "Formateur qui scale sa production de tutos vidéo",
      description:
        "Cloner son visage + générer plusieurs tutos par mois sans se filmer à chaque fois. HeyGen est la solution la plus directe.",
      gagnant: "B",
    },
    {
      profil: "Créateur avancé qui veut le meilleur des deux",
      description:
        "Voix ElevenLabs importée dans HeyGen pour un avatar avec voix ultra-naturelle. Workflow pro mais coûteux, pertinent pour du contenu premium.",
      gagnant: "B",
    },
  ],
  verdictFinal: {
    headline: "En résumé.",
    paragraph: (
      <>
        ElevenLabs pour la voix seule (moins cher, meilleure qualité FR).
        HeyGen pour la vidéo avec avatar (plus cher, mais couvre un besoin
        qu&apos;ElevenLabs ne couvre pas). Le bon choix dépend de ton format
        de contenu. Workflow avancé combiné : voix{" "}
        <strong className="text-teal-400">ElevenLabs</strong>{" "}importée dans{" "}
        <strong className="text-cyan-400">HeyGen</strong>{" "}pour un rendu
        maximal.
      </>
    ),
    ctaGagnant: "A",
    ctaText: "Essayer ElevenLabs →",
  },
  faq: [
    {
      question: "Peut-on utiliser les deux ensemble ?",
      answer: (
        <>
          Oui, et c&apos;est un workflow pratiqué par les créateurs avancés.
          Tu génères la voix avec{" "}
          <Link href="/outils/elevenlabs" className="text-teal-400 hover:underline">
            ElevenLabs
          </Link>{" "}
          (qualité FR supérieure), tu importes le fichier audio dans{" "}
          <Link href="/outils/heygen" className="text-cyan-400 hover:underline">
            HeyGen
          </Link>{" "}
          qui anime l&apos;avatar en sync labiale avec cette voix. Résultat :
          avatar vidéo avec voix au rendu maximal. Coût combiné : environ
          30 à 51 $/mois selon les plans retenus (ElevenLabs Starter ou
          Creator + HeyGen Creator).
        </>
      ),
    },
    {
      question: "Pour une chaîne YouTube faceless, lequel prendre ?",
      answer: (
        <>
          <Link href="/outils/elevenlabs" className="text-teal-400 hover:underline">
            ElevenLabs
          </Link>{" "}
          dans la majorité des cas. Une chaîne faceless repose sur la voix et
          les visuels d&apos;illustration. Pas besoin d&apos;avatar. Tu
          combineras ElevenLabs avec un éditeur vidéo (
          <Link href="/outils/capcut" className="text-sky-400 hover:underline">
            CapCut
          </Link>
          ,{" "}
          <Link href="/outils/davinci" className="text-red-400 hover:underline">
            DaVinci
          </Link>
          , Premiere) pour monter la vidéo finale. Beaucoup moins cher
          qu&apos;HeyGen et rendu FR supérieur.
        </>
      ),
    },
    {
      question: "HeyGen remplace-t-il un tournage réel ?",
      answer:
        "Pour du contenu marketing, formation, B2B : souvent oui. Le rendu est suffisamment pro pour être diffusé. Pour du contenu authentique (vlog, témoignage, présence scène), pas encore. Les audiences détectent de plus en plus facilement les avatars IA et peuvent se désengager. C'est un outil complémentaire plus qu'un remplacement universel.",
    },
    {
      question: "La qualité FR d'ElevenLabs est-elle vraiment supérieure ?",
      answer:
        "Selon les retours publics et les comparaisons disponibles en ligne (Reddit, démos YouTube), oui, sur la naturalité du phrasé, la gestion des liaisons, l'intonation. HeyGen est correct pour du contenu corporate mais moins convaincant pour du narratif long. Le critère est audible pour une oreille FR exigeante.",
    },
    {
      question: "Quel modèle économique choisir : crédits ou minutes ?",
      answer: (
        <>
          <Link href="/outils/elevenlabs" className="text-teal-400 hover:underline">
            ElevenLabs
          </Link>{" "}
          facture au crédit (10k crédits/mois en Free, 30k en Starter à 6 $/mois,
          121k en Creator à 22 $/mois). Un crédit correspond à une génération
          dont le coût varie selon le modèle utilisé.{" "}
          <Link href="/outils/heygen" className="text-cyan-400 hover:underline">
            HeyGen
          </Link>{" "}
          facture via un système de crédits (Creator 600 crédits/mois à
          29 $/mo mensuel ou 24 $/mo annuel). Pour un volume régulier de vidéos courtes avec
          avatar, HeyGen peut être plus avantageux. Pour du long narré en voix
          pure, ElevenLabs reste plus efficient. Fais le calcul sur ton volume
                  mensuel réel avant de trancher.
        </>
      ),
    },
  ],
};
