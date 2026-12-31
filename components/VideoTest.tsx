import type { ReactNode } from "react";

/**
 * Clip produit par un outil pendant un test de première main, lisible
 * directement sur la page.
 *
 * Le fichier était jusqu'ici proposé en simple lien de téléchargement : le
 * visiteur devait récupérer un fichier puis l'ouvrir ailleurs, ce que presque
 * personne ne fait. Or c'est la seule preuve directe de ce que l'outil a
 * réellement livré sans paiement.
 *
 * Lecteur natif du navigateur, sans JavaScript ajouté. `preload="none"` plus
 * une image d'aperçu : la page reste légère tant que le visiteur ne clique
 * pas, et la carte ne s'affiche pas comme un rectangle noir.
 */
export default function VideoTest({
  src,
  poster,
  titre,
  meta,
  caption,
}: {
  src: string;
  poster?: string;
  titre: string;
  /** Format et durée, par exemple « 1080 × 1920 · 10 s ». */
  meta?: string;
  caption: ReactNode;
}) {
  return (
    <figure className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full">
      <div className="p-5 pb-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3">
          <span className="text-sm font-semibold text-slate-200">{titre}</span>
          {meta && (
            <span className="text-xs text-slate-500 whitespace-nowrap">
              {meta}
            </span>
          )}
        </div>
      </div>
      <div className="px-5 pb-5">
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          controls
          preload="none"
          poster={poster}
          src={src}
          playsInline
          className="block mx-auto w-auto max-w-full max-h-[60vh] rounded-lg bg-slate-950"
        >
          Votre navigateur ne sait pas lire les vidéos.{" "}
          <a href={src} className="text-cyan-400 hover:underline">
            Télécharger le clip
          </a>
          .
        </video>
      </div>
      <figcaption className="text-sm text-slate-400 leading-relaxed p-5 border-t border-slate-800/60 mt-auto">
        {caption}
      </figcaption>
    </figure>
  );
}
