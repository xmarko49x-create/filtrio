import Link from "next/link";
import type { FicheData } from "@/components/fiche/FicheOutilLayout";
import { SCORING_BY_SLUG } from "@/lib/scoring";
import FigureTest from "@/components/FigureTest";
import VideoTest from "@/components/VideoTest";

export const heygenFiche: FicheData = {
  slug: "heygen",
  hero: {
    h1: "HeyGen : l'avis complet",
    tagline:
      "Plateforme d'avatars IA vidéo spécialisée dans le contenu marketing multilingue et la formation scalable. Custom Digital Twins, 700+ Stock Video Avatars sur Creator, sync labiale Video Translation multilingue. Voici pour qui il vaut son prix.",
    badges: [
      { label: "Avatars IA réalistes", tone: "primary" },
      { label: "Doublage multilingue", tone: "accent" },
      { label: "Contenu B2B & formation", tone: "neutral" },
    ],
    origine: "USA",
    tempsLecture: 8,
    lastCheck: "06/11/2026",
    contentUpdate: "01/01/2027",
  },
  verdict30s: [
    {
      question: "C'est quoi ?",
      answer:
        "Plateforme d'avatars IA vidéo. Tu écris un script, tu choisis un avatar (parmi la bibliothèque ou en clonant ton visage), et HeyGen génère une vidéo complète avec sync labiale. Spécialité : le doublage multilingue vidéo.",
    },
    {
      question: "Pour qui ?",
      answer:
        "Marques qui produisent du contenu marketing multilingue, équipes formation interne qui veulent scaler, marketeurs qui produisent des pubs personnalisées, créateurs de contenu pédagogique. Pas un outil de créateur solo classique.",
    },
    {
      question: "Combien ?",
      answer:
        "Plan Free disponible (3 vidéos/mois avec watermark, vidéos jusqu'à 1 min). Creator à 29 $/mois en mensuel ou 24 $/mois en annuel (600 crédits/mois, vidéos jusqu'à 30 min, voice cloning, 175+ langues, 1080p, sans watermark). Pro à partir de 49 $/mois (1 000 crédits/mois, export 4K, paliers de crédits ajustables). Business à 149 $/mois (+ 20 $ par siège supplémentaire). Enterprise sur devis. Facturation en USD.",
    },
    {
      question: "Est-ce qu'on le recommande ?",
      answer: (
        <>
          <strong className="text-cyan-400">Oui, mais sur un besoin précis</strong>{" "}
          : avatar vidéo complet avec sync labiale. Pour tout le reste,
          d&apos;autres outils sont mieux adaptés.
        </>
      ),
    },
  ],
  sectionApresVerdict: {
    titre: "HeyGen : notre test du 1er janvier 2027 sur un texte français",
    contenu: (
      <>
        <p>
          Le 1er janvier 2027, nous avons créé un compte gratuit, sans carte
          bancaire, et fait lire à un avatar le même texte français de 272
          caractères que celui soumis à{" "}
          <Link
            href="/outils/elevenlabs#test"
            className="text-cyan-400 hover:underline"
          >
            ElevenLabs
          </Link>{" "}
          deux jours plus tôt. Mêmes pièges, même longueur : des montants en
          euros avec décimales, une date écrite en chiffres, un rapport
          technique noté avec deux-points, et une phrase à homographes.
        </p>
        <p>Deux repères reviennent dans les légendes :</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-slate-100">Testé</strong>{" "}— nous avons
            réellement fait l&apos;action pendant la session.
          </li>
          <li>
            <strong className="text-slate-100">Observé</strong>{" "}— la fonction
            est visible à l&apos;écran, mais nous ne l&apos;avons pas utilisée.
          </li>
        </ul>

        <h3 className="text-2xl font-bold text-slate-100 pt-10">
          Ce que donne le plan gratuit
        </h3>
        <p>
          L&apos;écran d&apos;inscription annonce trois vidéos par mois, d&apos;une
          minute maximum chacune, avec filigrane, et plus de 30 langues. La
          création d&apos;un avatar à son image est proposée dès
          l&apos;inscription, mais elle est facultative : une croix permet de
          passer l&apos;étape, et la bibliothèque de présentateurs est
          accessible sans fournir la moindre photo.
        </p>
        <FigureTest
          src="/tests/2027-01-01/heygen-presentateurs-publics.png"
          alt="Bibliothèque de présentateurs publics de HeyGen, accessible sur le plan gratuit"
          caption={
            <>
              <strong className="text-slate-100">Testé.</strong>{" "}L&apos;onglet
              « Public Avatars » donne accès aux présentateurs prêts à
              l&apos;emploi sans créer d&apos;avatar personnel. Nous avons pris
              le premier venu, sans chercher le plus convaincant.
            </>
          }
        />
        <FigureTest
          src="/tests/2027-01-01/heygen-limites-plan-gratuit.png"
          alt="Fenêtre de génération de HeyGen listant les fonctions réservées aux plans payants"
          caption={
            <>
              <strong className="text-slate-100">Testé.</strong>{" "}La fenêtre de
              génération liste ce que le gratuit n&apos;a pas : retrait du
              filigrane, export en 1080p, export WebM, clonage vocal,
              traitement prioritaire. Le mode rapide consomme le double de
              crédits et n&apos;est pas inclus.
            </>
          }
        />

        <h3 className="text-2xl font-bold text-slate-100 pt-10">
          HeyGen détecte le français tout seul, et ne dit rien
        </h3>
        <p>
          C&apos;est la différence la plus nette avec ElevenLabs, et elle porte
          sur la méthode plutôt que sur la qualité. Dès le script collé, le
          panneau de voix affiche <strong>« Language : French »</strong>{" "}avec
          la mention <em>« Detected »</em>. HeyGen a reconnu la langue et a
          réglé le moteur en conséquence, sans rien demander ni signaler.
        </p>
        <p>
          Deux jours plus tôt, sur le même texte, ElevenLabs affichait au
          contraire un avertissement,{" "}
          <em>« Use a French voice for best results »</em>, et laissait le
          réglage sur « Auto ». L&apos;un prévient et laisse décider,
          l&apos;autre décide seul et se tait.
        </p>
        <FigureTest
          src="/tests/2027-01-01/heygen-voix-francais-detecte.png"
          alt="Panneau de voix de HeyGen affichant Language French avec la mention Detected"
          caption={
            <>
              <strong className="text-slate-100">Testé.</strong>{" "}La langue est
              passée sur French automatiquement, avec la mention « Detected ».
              Nous n&apos;avons touché à aucun réglage avant de générer.
            </>
          }
        />
        <FigureTest
          src="/tests/2027-01-01/heygen-accents-francophones.png"
          alt="Liste des accents francophones proposés par HeyGen : France, Belgique, Canada, Suisse"
          caption={
            <>
              <strong className="text-slate-100">Observé.</strong>{" "}Quatre
              accents francophones sont proposés en plus de l&apos;accent
              d&apos;origine de l&apos;avatar : France, Belgique, Canada,
              Suisse. Aucun n&apos;affichait de cadenas. Nous avons laissé
              « Original accent », c&apos;est-à-dire le réglage par défaut, et
              nous n&apos;avons donc essayé aucun des quatre.
            </>
          }
        />

        <h3 className="text-2xl font-bold text-slate-100 pt-10">
          Le résultat : trois pièges sur quatre
        </h3>
        <VideoTest
          src="/tests/2027-01-01/heygen-export-720x1280.mp4"
          poster="/tests/2027-01-01/heygen-export-720x1280-poster.jpg"
          titre="HeyGen, présentateur public, accent d'origine, plan gratuit"
          meta="720 × 1280 · 23 s · 15,4 Mo"
          caption={
            <>
              <strong className="text-slate-100">Testé.</strong>{" "}Le fichier
              téléchargé depuis le plan gratuit, sans retouche. Le filigrane
              HeyGen est incrusté en bas de l&apos;image. Les jugements de
              prononciation ci-dessous reposent sur une écoute humaine, la
              nôtre : la vidéo est publiée pour que tu puisses juger
              toi-même.
            </>
          }
        />
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-slate-100">
              Les montants avec décimales
            </strong>{" "}
            sont lus correctement, en euros.
          </li>
          <li>
            <strong className="text-slate-100">La date « 24/08/2026 »</strong>{" "}
            est lue « 24 août ». Pas de barres obliques prononcées.
          </li>
          <li>
            <strong className="text-slate-100">Le rapport « 16:9 »</strong>{" "}est
            lu comme un rapport, et non comme une heure.
          </li>
          <li>
            <strong className="text-slate-100">
              « Les poules du couvent couvent » : échec.
            </strong>{" "}
            Les deux occurrences sont prononcées de la même façon, alors
            qu&apos;il fallait distinguer le nom du verbe. Sur le même texte,
            ElevenLabs avait réussi ce passage.
          </li>
        </ul>
        <p>
          Les mots anglais du texte, « workflow », « shorts » et
          « watermark », passent avec un accent perceptible. Ils restent
          compréhensibles, mais s&apos;entendent comme des corps étrangers dans
          la phrase française, ce qui tient au réglage par défaut :
          l&apos;avatar conserve son accent d&apos;origine.
        </p>

        <h3 className="text-2xl font-bold text-slate-100 pt-10">Les mesures</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            272 caractères produisent une vidéo de{" "}
            <strong className="text-slate-100">23 secondes</strong>, la même
            durée que l&apos;extrait audio d&apos;ElevenLabs sur le même texte.
          </li>
          <li>
            Génération en{" "}
            <strong className="text-slate-100">environ 1 minute</strong>, mode
            rapide désactivé.
          </li>
          <li>
            Export en 720 × 1280, H.264 et AAC, 15,4 Mo. Le 1080p est réservé
            aux plans payants.
          </li>
          <li>
            Une vidéo consommée sur les trois du mois.
          </li>
        </ul>

        <h3 className="text-2xl font-bold text-slate-100 pt-10">
          Ce que nous n&apos;avons pas testé
        </h3>
        <p>
          Le clonage de visage, le doublage d&apos;une vidéo existante, les
          quatre accents francophones, le mode rapide, l&apos;API et les
          modèles avancés sont visibles dans l&apos;interface mais n&apos;ont
          pas été manipulés. Tout ce que cette fiche en dit provient de la
          documentation officielle, pas de notre expérience.
        </p>
      </>
    ),
  },
  porQui: [
    "Tu veux produire du contenu vidéo avec un visage sans filmer",
    "Tu dois décliner tes vidéos dans 5-10+ langues",
    "Tu fais du contenu marketing B2B, de la formation, ou du tuto corporate",
    "Tu veux cloner ton propre visage pour industrialiser ta production",
    "Tu veux un rendu pro sans équipe de tournage",
    "Tu as un budget à partir de 29 $/mois à allouer",
  ],
  pasPourQui: [
    "Tu fais du contenu authentique personnel face cam (YouTube, TikTok)",
    <>
      Tu veux juste de la voix off sans avatar (→{" "}
      <Link
        href="/outils/elevenlabs"
        className="text-teal-400 hover:underline"
      >
        ElevenLabs
      </Link>
      )
    </>,
    "Tu as un budget très limité",
    "Tu cherches un rendu 100% indiscernable (avatar encore perceptible)",
    "Ton contenu repose sur l'émotion et la présence humaine",
    "Tu veux un éditeur vidéo complet avec timeline",
  ],
  scoring: SCORING_BY_SLUG.heygen,
  fonctionnalites: [
    {
      titre: "Avatars IA stock et custom",
      description:
        "500+ stock photo avatars sur le plan Free, 700+ Stock Video Avatars débloqués sur Creator. Possibilité de créer un Custom Digital Twin (1 sur Creator, jusqu'à 5 sur Business). Le choix de l'avatar conditionne fortement la crédibilité du rendu.",
    },
    {
      titre: "Custom Digital Twin",
      description:
        "Avatar personnalisé à partir d'une captation vidéo de toi. L'outil recrée ton visage et tes expressions. Disponible dès Creator (1 twin) et Business (5 twins), avec vérification d'identité.",
    },
    {
      titre: "Video Translation multilingue",
      description:
        "Transforme une vidéo existante dans une autre langue en ajustant la sync labiale. 175+ langues et dialectes supportés sur Creator (contre 30+ langues en trial sur Free). Qualité variable selon la langue cible.",
    },
    {
      titre: "Script-to-Video",
      description:
        "Workflow phare : tu écris ou colles un script, tu choisis l'avatar et la voix, tu ajoutes éventuellement des visuels, et HeyGen génère la vidéo complète en quelques minutes.",
    },
    {
      titre: "Interactive Avatar",
      description:
        "Disponible sur plans Team+ : avatar en temps réel qui peut converser avec un utilisateur. Utile pour les chatbots vidéo, agents commerciaux automatisés, démos interactives.",
    },
    {
      titre: "Templates marketing",
      description:
        "Bibliothèque de templates vidéo prêts à l'emploi : témoignage, pub produit, tuto, formation. Accélère fortement la production pour qui n'a pas d'idée créative au départ.",
    },
  ],
  plans: [
    {
      nom: "Free",
      prix: "0 $",
      prixSub: "Pour tester",
      cible: "Découverte de l'outil",
      features: [
        "3 videos per month",
        "Videos up to 1-min",
        "1 Custom Digital Twin",
        "Standard video processing",
        "500+ stock photo avatars",
        "720p video export",
        "Trial access to Avatar IV, Agent, Video Translation (30+ languages)",
      ],
    },
    {
      nom: "Creator",
      prix: "29 $/mois",
      prixSub: "Mensuel · ou 24 $/mois en annuel",
      cible: "Créateurs solo, marketeurs",
      features: [
        "600 crédits/mois",
        "Videos up to 30-mins",
        "1 Custom Digital Twin",
        "Unlimited Photo Avatars",
        "700+ Stock Video Avatars",
        "Voice cloning",
        "175+ languages and dialects",
        "Fast video processing · 1080p export",
        "Brand kit · Watermark removal",
      ],
    },
    {
      nom: "Pro",
      prix: "À partir de 49 $/mois",
      prixSub: "1 000 crédits/mois · paliers ajustables selon l'usage",
      cible: "Créateurs avancés, production premium à l'échelle",
      features: [
        "Tout Creator, plus :",
        "1 000 crédits/mois (paliers supérieurs disponibles)",
        "Export vidéo 4K",
        "Traitement vidéo plus rapide",
        "Usage mensuel personnalisable",
        "Édition et relecture des scripts de traduction",
      ],
    },
    {
      nom: "Business",
      prix: "149 $/mois",
      prixSub: "+ 20 $ par siège supplémentaire",
      cible: "Équipes, agences",
      features: [
        "Vidéos jusqu'à 60 minutes",
        "Export vidéo 4K",
        "Traitement vidéo accéléré",
        "Avatar V, le modèle d'avatar le plus récent (inclus dès le plan Pro)",
        "5× plus de quota de génération IA",
        "5 jumeaux numériques personnalisés (Custom Digital Twins)",
        "Édition et relecture des scripts de traduction",
        "Vidéo interactive (quiz, liens cliquables, scénarios à branches)",
        "Intégrations n8n, Make, HubSpot et Zapier",
      ],
    },
    {
      nom: "Enterprise",
      prix: "Sur devis",
      prixSub: "Organisations & grandes équipes",
      cible: "Production vidéo IA sur mesure, qualité studio",
      features: [
        "Vidéos illimitées, durée maximale levée",
        "Traitement vidéo prioritaire",
        "Gestion multi-espaces de travail",
        "Sièges de relecture dédiés à la traduction vidéo",
        "Sécurité et confidentialité de niveau entreprise",
        "Provisioning utilisateurs SCIM, authentification SSO",
      ],
    },
  ],
  alternatives: [
    {
      slug: "elevenlabs",
      comment:
        "Si tu veux juste la voix IA sans avatar. Bien moins cher, meilleure qualité FR. Alternative la plus logique pour beaucoup de créateurs.",
    },
    {
      slug: "synthesia",
      comment:
        "Concurrent direct d'HeyGen, plus orienté corporate/formation. Avatars plus \"pro\", moins créatifs. Plans plus chers mais souvent préféré en B2B.",
    },
    {
      slug: "d-id",
      comment:
        "Alternative plus accessible, spécialisée dans l'animation de photos statiques en vidéos parlantes. Rendu plus \"cartoon\" qu'HeyGen.",
    },
  ],
  faq: [
    {
      question: "HeyGen ou ElevenLabs, lequel choisir ?",
      answer: (
        <>
          HeyGen si tu veux un avatar vidéo complet (visage + voix + sync
          labiale). ElevenLabs si tu veux juste la voix IA pour de la voix off
          sur tes propres images. Les deux sont complémentaires, pas
          concurrents. Voir le{" "}
          <Link
            href="/comparatifs/elevenlabs-vs-heygen"
            className="text-cyan-400 hover:underline"
          >
            comparatif direct
          </Link>
          .
        </>
      ),
    },
    {
      question: "Peut-on cloner son propre visage ?",
      answer:
        "Oui, via la fonctionnalité Custom Digital Twin : 1 twin inclus sur Creator, 5 twins sur Business. Le processus demande une captation vidéo propre et une vérification d'identité pour éviter les deepfakes. Le clonage prend quelques heures côté HeyGen. Résultat généralement convaincant sur voix et expressions basiques.",
    },
    {
      question: "La sync labiale fonctionne-t-elle bien en français ?",
      answer:
        "Correctement, avec quelques glitches sur les sons nasaux typiques du français (ent, in, on). Sur un œil attentif, la sync reste détectable. Pour une vidéo corporate ou formation, c'est largement acceptable. Pour un rendu premium indiscernable, non.",
    },
    {
      question: "Est-ce légal d'utiliser des avatars IA dans mes vidéos ?",
      answer:
        "Oui, HeyGen respecte les cadres légaux. Pour les avatars pré-conçus, les droits sont couverts. Pour un avatar custom (clonage), tu dois avoir le consentement de la personne (la tienne si c'est toi). Certaines régulations locales (ex : certains pays européens) imposent un disclaimer IA visible sur la vidéo.",
    },
    {
      question: "Les avatars sont-ils vraiment indiscernables de vrais humains ?",
      answer:
        "Non. Les avatars premium sont très convaincants mais un œil attentif repère encore les micro-expressions figées ou la sync labiale légèrement décalée. Au fur et à mesure que le public s'habitue aux avatars IA, la détection devient plus facile. À prendre en compte pour le choix d'usage.",
    },
    {
      question: "Peut-on intégrer HeyGen dans un workflow automatisé ?",
      answer:
        "Oui sur plans Business et Enterprise. API REST documentée, intégrations natives Make et Zapier, auto-reload credits. Permet d'industrialiser la production : chaque nouvelle fiche produit déclenche une vidéo avatar, chaque nouvel article devient une vidéo explicative. Gain de temps considérable à l'échelle.",
    },
  ],
  ctaFinal: {
    headline: "Prêt à tester HeyGen ?",
    sub: "Le plan gratuit permet de tester la qualité des avatars sur ton script avant de t'engager. Creator à 29 $/mois pour les créateurs solo, Business à 149 $/mois pour les équipes.",
    buttonText: "Essayer HeyGen",
  },
};
