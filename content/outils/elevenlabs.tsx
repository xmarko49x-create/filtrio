import Link from "next/link";
import type { FicheData } from "@/components/fiche/FicheOutilLayout";
import { SCORING_BY_SLUG } from "@/lib/scoring";
import FigureTest from "@/components/FigureTest";
import AudioTest from "@/components/AudioTest";

export const elevenlabsFiche: FicheData = {
  slug: "elevenlabs",
  hero: {
    h1: "ElevenLabs : l'avis complet",
    tagline:
      "Référence de la voix IA, particulièrement convaincante en français. Clonage vocal, doublage multilingue, API solide. Voici pour qui il vaut son prix, pour qui il ne vaut pas.",
    badges: [
      { label: "Référence voix IA", tone: "primary" },
      { label: "API solide", tone: "accent" },
      { label: "Voix off & narration", tone: "neutral" },
    ],
    origine: "USA",
    tempsLecture: 8,
    lastCheck: "06/11/2026",
    contentUpdate: "30/12/2026",
  },
  verdict30s: [
    {
      question: "C'est quoi ?",
      answer:
        "Plateforme de génération et clonage de voix par IA. Spécialisée dans la synthèse vocale ultra-réaliste, le doublage vidéo multi-langues et la création de voix personnalisées à partir d'un extrait audio court.",
    },
    {
      question: "Pour qui ?",
      answer:
        "Créateurs vidéo qui ont besoin de voix off sans enregistrer, YouTubeurs sans face cam, podcasteurs qui veulent doubler leurs épisodes, marques qui produisent du contenu multilingue, auteurs audiobook.",
    },
    {
      question: "Combien ?",
      answer:
        "Plan gratuit avec 10 000 credits/mois. Starter à 6 $/mois (30k credits, commercial license, voice cloning), Creator à 22 $/mois (121k credits, Professional Voice Cloning), Pro à 99 $/mois (600k credits, audio 192kbps). Scale à 299 $/mois et Business à 990 $/mois pour les équipes. Enterprise sur devis. Facturation en USD, hors taxes.",
    },
    {
      question: "Est-ce qu'on le recommande ?",
      answer: (
        <>
          <strong className="text-teal-400">Oui</strong>, pour la majorité des
          créateurs qui veulent une voix IA naturelle et
          convaincante. C&apos;est l&apos;option de référence selon les retours
          publics.
        </>
      ),
    },
  ],
  sectionApresVerdict: {
    titre: "ElevenLabs : notre test du 30 décembre 2026 sur un texte français",
    contenu: (
      <>
        <p>
          Le 30 décembre 2026, nous avons fait lire à ElevenLabs un texte
          français de 272 caractères, dans l&apos;outil Text to Speech. Le
          texte a été écrit pour l&apos;occasion et concentre quatre
          difficultés que les moteurs de synthèse vocale ratent souvent : des
          montants en euros avec décimales, une date écrite en chiffres, un
          rapport technique noté avec deux-points, et une phrase à homographes.
        </p>
        <p>
          <strong className="text-slate-100">
            Une précision qui compte avant tout le reste.
          </strong>{" "}
          La session a été faite depuis un compte affichant 47 448 crédits,
          donc très au-delà du quota gratuit de 10 000 crédits par mois annoncé
          sur la page tarifs d&apos;ElevenLabs. Ce test ne dit donc rien de ce
          que permet le plan gratuit, et il n&apos;entre pas dans notre{" "}
          <Link href="/banc-essai" className="text-cyan-400 hover:underline">
            banc d&apos;essai comparatif
          </Link>
          , qui ne compare que des offres gratuites.
        </p>
        <p>
          Cela dit, ce que tu vas entendre n&apos;est probablement pas réservé
          aux comptes payants. D&apos;après la page tarifs d&apos;ElevenLabs,
          ce qui sépare les paliers est le nombre de crédits mensuels, le type
          de clonage vocal et la qualité audio à partir du palier Pro : elle
          n&apos;annonce pas de moteur de synthèse différent pour le plan
          gratuit. Le rendu vocal de l&apos;extrait ci-dessous devrait donc
          être celui qu&apos;obtient aussi un compte gratuit, à deux réserves
          près : le quota de 10 000 crédits y limite fortement le volume, et la
          licence commerciale n&apos;y est pas incluse. Nous l&apos;écrivons
          d&apos;après leur documentation, pas d&apos;après une vérification de
          notre part.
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
            Nous ne portons donc aucun jugement dessus.
          </li>
        </ul>

        <h3 className="text-2xl font-bold text-slate-100 pt-10">Le texte soumis</h3>
        <blockquote className="border-l-2 border-slate-700 pl-5 text-slate-300 italic">
          CapCut affiche 23,99 € par mois et 199,99 € par an. Sur l&apos;App
          Store, le relevé du 24/08/2026 indiquait 109,99 €. Même outil, 90 €
          d&apos;écart. Un workflow de shorts, un export en 16:9, un
          watermark : les mots sont anglais, les factures en euros. Les poules
          du couvent couvent.
        </blockquote>

        <h3 className="text-2xl font-bold text-slate-100 pt-10">ElevenLabs déconseille lui-même la voix choisie</h3>
        <p>
          Premier constat, et il est contre-intuitif. Dès que le texte français
          est collé, l&apos;interface détecte la langue et affiche{" "}
          <em>« Use a French voice for best results »</em>, en proposant trois
          voix françaises de sa bibliothèque : Bian, Hugo - Deep French
          Storyteller et Clémence. La voix que nous avions sélectionnée,{" "}
          <strong>Max - Elearning and Documentary</strong>, ne porte pas de
          drapeau français.
        </p>
        <FigureTest
          src="/tests/2026-12-30/elevenlabs-tts-avertissement-voix-francaise.png"
          alt="Écran Text to Speech d'ElevenLabs avec le texte français collé et l'avertissement conseillant d'utiliser une voix française"
          caption={
            <>
              <strong className="text-slate-100">Testé.</strong>{" "}Le texte collé
              avant génération. À droite, l&apos;avertissement{" "}
              <em>« Use a French voice for best results »</em> et les trois voix
              françaises suggérées. Le réglage Language est resté sur{" "}
              <em>« Auto (Recommended) »</em>, le modèle sur Eleven v4, et nous
              n&apos;avons pas changé de voix.
            </>
          }
        />
        <p>
          Nous avons généré malgré l&apos;avertissement, précisément pour
          savoir ce qu&apos;il valait.
        </p>

        <h3 className="text-2xl font-bold text-slate-100 pt-10">Le résultat : quatre pièges sur quatre</h3>
        <AudioTest
          src="/tests/2026-12-30/elevenlabs-test-francais-max-v4.mp3"
          titre="ElevenLabs, voix Max - Elearning and Documentary, modèle Eleven v4"
          duree="23 s · MP3 44,1 kHz mono"
          caption={
            <>
              <strong className="text-slate-100">Testé.</strong>{" "}Le fichier
              exporté pendant la session, sans retouche ni montage. Les
              jugements de prononciation ci-dessous reposent sur une écoute
              humaine, la nôtre, et non sur une mesure automatique : l&apos;extrait est
              publié pour que tu puisses juger par toi-même.
            </>
          }
        />
        <p>Sur les quatre difficultés plantées dans le texte :</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-slate-100">
              Les montants avec décimales
            </strong>{" "}
            sont lus en euros, décimales comprises, et non en anglais.
          </li>
          <li>
            <strong className="text-slate-100">La date « 24/08/2026 »</strong>{" "}
            est lue « 24 août ». Ni barres obliques prononcées, ni inversion à
            l&apos;américaine.
          </li>
          <li>
            <strong className="text-slate-100">Le rapport « 16:9 »</strong>{" "}est
            lu « 16 pour 9 », qui est la lecture française normale d&apos;un
            rapport. Surtout, le moteur évite le piège réel, qui était de
            prendre les deux-points pour une heure et de dire « seize heures
            neuf ».
          </li>
          <li>
            <strong className="text-slate-100">
              « Les poules du couvent couvent »
            </strong>{" "}
            : les deux occurrences sont prononcées différemment, le nom puis le
            verbe. C&apos;est la difficulté qui fait tomber le plus de moteurs,
            parce qu&apos;aucune règle d&apos;orthographe ne permet de trancher,
            seulement le sens de la phrase.
          </li>
        </ul>
        <p>
          Autrement dit : une voix qu&apos;ElevenLabs signale lui-même comme
          inadaptée au français a lu ce français sans faute repérable à
          l&apos;oreille. L&apos;avertissement de l&apos;interface est prudent
          plutôt que nécessaire.
        </p>
        <FigureTest
          src="/tests/2026-12-30/elevenlabs-resultat-deux-versions.png"
          alt="Résultat de la génération ElevenLabs : deux versions audio et une proposition de conversion en vidéo d'avatar"
          caption={
            <>
              <strong className="text-slate-100">Testé.</strong>{" "}Une seule
              demande produit deux versions, écoutables et téléchargeables
              séparément. Le compteur indique 272 caractères sur une limite
              affichée de 100 000 par génération.{" "}
              <strong className="text-slate-100">Observé :</strong>{" "}le bandeau
              du haut propose de transformer la voix en vidéo d&apos;avatar,
              fonction que nous n&apos;avons pas déclenchée.
            </>
          }
        />

        <h3 className="text-2xl font-bold text-slate-100 pt-10">Les mesures</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            272 caractères produisent{" "}
            <strong className="text-slate-100">23,07 secondes</strong>{" "}de
            parole, soit environ 700 caractères pour une minute de français.
          </li>
          <li>
            Export en MP3, 44,1 kHz,{" "}
            <strong className="text-slate-100">mono</strong>, 128 kbps
            annoncés. La stéréo et les débits supérieurs relèvent des paliers
            hauts, d&apos;après la page tarifs.
          </li>
          <li>
            Une demande a renvoyé{" "}
            <strong className="text-slate-100">deux versions</strong>, sans que
            nous l&apos;ayons demandé.
          </li>
          <li>
            Réglages au moment du test : modèle Eleven v4, Stability 50,
            Similarity 75, Language sur Auto.
          </li>
        </ul>
        <p>
          Nous ne publions pas le coût en crédits de cette génération : le
          compteur était masqué par l&apos;indicateur de chargement sur nos
          captures, et nous ne donnons pas un chiffre que nous n&apos;avons pas
          lu.
        </p>

        <h3 className="text-2xl font-bold text-slate-100 pt-10">Ce que nous n&apos;avons pas testé</h3>
        <p>
          Cette session portait sur la synthèse vocale française, et sur elle
          seule. Le clonage vocal, le doublage multilingue, l&apos;API, le
          Studio, les effets sonores, la musique et la transformation en vidéo
          d&apos;avatar sont visibles dans l&apos;interface mais n&apos;ont pas
          été manipulés. Tout ce que la fiche en dit relève de la
          documentation officielle, pas de notre expérience.
        </p>
        <FigureTest
          src="/tests/2026-12-30/elevenlabs-bibliotheque-voix-francaises.png"
          alt="Bibliothèque de voix d'ElevenLabs affichant plusieurs voix françaises en tendance"
          caption={
            <>
              <strong className="text-slate-100">Observé.</strong>{" "}La
              bibliothèque met en avant plusieurs voix françaises, dont Paul K,
              Romain, Aurore et Gustave. Nous n&apos;en avons essayé aucune : le
              test a été mené avec la voix déjà sélectionnée, volontairement.
            </>
          }
        />
      </>
    ),
  },
  porQui: [
    "Tu fais des voix off pour vidéos YouTube, TikTok, formations",
    "Tu veux cloner ta propre voix pour gagner du temps",
    "Tu veux doubler ton contenu dans d'autres langues",
    "Tu produis des audiobooks ou des podcasts narrés",
    "La qualité vocale est un critère non-négociable",
    "Tu veux tester en gratuit avant de payer",
  ],
  pasPourQui: [
    "Tu fais du face cam et parles toi-même dans toutes tes vidéos",
    <>
      Tu veux aussi un avatar vidéo (→{" "}
      <Link href="/outils/heygen" className="text-cyan-400 hover:underline">
        HeyGen
      </Link>
      )
    </>,
    "Tu produis énormément de contenu long (coût par credit à surveiller)",
    "Ta priorité est le prix au volume (alternatives plus adaptées)",
    "Tu cherches un outil complet de montage/édition vidéo",
    "Tu as besoin d'une facturation EUR avec TVA FR native",
  ],
  scoring: SCORING_BY_SLUG.elevenlabs,
  fonctionnalites: [
    {
      titre: "Synthèse vocale multilingue",
      description:
        "Plus de 30 langues supportées avec un rendu naturel, dont un français particulièrement travaillé. Contrôle du débit, de l'émotion, de l'intonation. Idéal pour voix off.",
    },
    {
      titre: "Clonage vocal (Instant & Professional)",
      description:
        "Instant Voice Cloning dès le Starter : clone une voix à partir d'un extrait audio court. Professional Voice Cloning sur le Creator+ : qualité pro à partir d'un dataset plus fourni.",
    },
    {
      titre: "Doublage vidéo multilingue",
      description:
        "Traduit automatiquement ta vidéo dans une autre langue en conservant le timbre de la voix source. Utile pour toucher un public international sans réenregistrer.",
    },
    {
      titre: "Voice Library",
      description:
        "Bibliothèque de voix prêtes à l'emploi, communautaire et pro. Voix catégorisées par âge, genre, ton, langue. Utile pour trouver rapidement le bon timbre sans cloner.",
    },
    {
      titre: "API complète",
      description:
        "API REST bien documentée pour intégrer la génération vocale dans tes workflows. Compatible Make, Zapier, scripts custom. Audio 192kbps et 44.1kHz PCM dès le plan Pro.",
    },
    {
      titre: "Studio, Sound Effects, Music",
      description:
        "En plus de la voix : Studio Productions, Sound Effects, Voice Design, Music, Image & Video. Un écosystème audio IA complet au-delà du TTS pur.",
    },
  ],
  plans: [
    {
      nom: "Free",
      prix: "0 $",
      prixSub: "Pour tester",
      cible: "Découverte de l'outil",
      features: [
        "10 000 credits/mois",
        "3 Projects in Studio",
        "Text to Speech, Speech to Text, Sound Effects",
        "Voice Design, Music, Productions",
      ],
    },
    {
      nom: "Starter",
      prix: "6 $/mois",
      prixSub: "Facturation mensuelle ou annuelle",
      cible: "Créateurs occasionnels",
      features: [
        "30 000 credits/mois",
        "Commercial License",
        "Instant Voice Cloning",
        "20 Projects in Studio",
        "Music commercial use · Dubbing Studio",
      ],
    },
    {
      nom: "Creator",
      prix: "22 $/mois",
      prixSub: "Premier mois à -50 % (11 $)",
      cible: "Créateurs réguliers · Plan populaire",
      features: [
        "121 000 credits/mois",
        "Professional Voice Cloning",
        "Additional Credits",
      ],
    },
    {
      nom: "Pro",
      prix: "99 $/mois",
      prixSub: "Facturation USD",
      cible: "Créateurs pros",
      features: [
        "600 000 credits/mois",
        "44.1kHz PCM audio output via API",
        "192kbps quality audio",
      ],
    },
    {
      nom: "Scale / Business / Enterprise",
      prix: "À partir de 299 $/mois",
      prixSub: "Équipes, agences, organisations",
      cible: "Collaboration & volume",
      features: [
        "Scale : 1.8M credits/mois, 3 seats, Team Collaboration (299 $/mois)",
        "Business : 6M credits/mois, 10 seats, Low-latency TTS (990 $/mois)",
        "Enterprise : custom pricing, SSO, DPA/BAA, support prioritaire",
      ],
    },
  ],
  alternatives: [
    {
      slug: "heygen",
      comment:
        "Pour qui veut un avatar vidéo complet (visage + voix + sync labiale). Plus cher mais couvre un besoin différent.",
    },
    {
      slug: "murf",
      comment:
        "Alternative voix IA à prix plus prévisible. Moins naturel qu'ElevenLabs selon les retours, mais intéressant pour gros volume.",
    },
    {
      slug: "play-ht",
      comment:
        "Concurrent direct d'ElevenLabs, plans plus abordables sur le volume. Qualité FR légèrement en retrait selon les retours publics.",
    },
  ],
  faq: [
    {
      question: "ElevenLabs est-il vraiment la meilleure voix IA en français ?",
      answer:
        "Selon les retours publics et notre analyse des fonctionnalités, oui sur le rendu naturel, les liaisons et les intonations. Certains concurrents (Murf, Play.ht) sont plus abordables sur le volume mais généralement en retrait sur la qualité FR pure.",
    },
    {
      question: "Comment fonctionne la facturation aux credits ?",
      answer:
        "Chaque génération consomme des credits, selon le modèle IA utilisé (1 credit = 1 caractère sur les modèles standard, 0.5 à 1 credit sur les modèles Flash/Turbo selon le plan). Les credits non utilisés peuvent être reportés jusqu'à deux mois sur un plan payant actif. Voir la FAQ officielle pour le détail exact.",
    },
    {
      question: "Le clonage vocal fonctionne-t-il bien en français ?",
      answer:
        "Oui, c'est même un des points forts. L'Instant Voice Cloning (dès le plan Starter) permet déjà un clone convaincant à partir d'un extrait audio FR propre. Le Professional Voice Cloning (dès le Creator) demande un dataset plus fourni pour une qualité pro.",
    },
    {
      question: "Peut-on cloner la voix de n'importe qui ?",
      answer:
        "Non. ElevenLabs impose une vérification : tu dois posséder les droits de la voix (la tienne ou autorisation écrite). Pour le clonage pro, enregistrement d'une phrase de consentement obligatoire. Mesure contre les deepfakes.",
    },
    {
      question: "Le doublage vidéo remplace-t-il un avatar IA comme HeyGen ?",
      answer: (
        <>
          Non. Le doublage ElevenLabs remplace la piste audio et conserve le
          timbre. Pour un avatar complet avec visage IA qui parle, c&apos;est{" "}
          <Link href="/outils/heygen" className="text-cyan-400 hover:underline">
            HeyGen
          </Link>{" "}
          qu&apos;il faut. Les deux outils sont complémentaires, pas
          concurrents.
        </>
      ),
    },
    {
      question: "Usage commercial autorisé dès le plan Starter ?",
      answer:
        "Oui, le plan Starter à 6 $/mois inclut la Commercial License. Le plan gratuit ne l'inclut pas. Vérifie les conditions exactes dans la documentation avant déploiement commercial à grande échelle.",
    },
  ],
  ctaFinal: {
    headline: "Prêt à tester ElevenLabs ?",
    sub: "Le plan gratuit (10 000 credits/mois) permet de comparer la qualité FR. Facturation USD, plans mensuels ou annuels.",
    buttonText: "Essayer ElevenLabs",
  },
};
