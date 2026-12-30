import type { ReactNode } from "react";

/**
 * Extrait audio produit pendant un test de première main, avec sa légende.
 *
 * Volontairement construit sur le lecteur natif du navigateur (`<audio controls>`)
 * plutôt que sur un lecteur maison : pas de JavaScript, pas de dépendance, et
 * les commandes restent celles que l'utilisateur connaît déjà, y compris les
 * raccourcis clavier et les lecteurs d'écran.
 *
 * `preload="none"` évite de télécharger le fichier tant que le visiteur n'a pas
 * cliqué : une fiche peut porter plusieurs extraits sans alourdir le premier
 * affichage.
 */
export default function AudioTest({
  src,
  titre,
  duree,
  caption,
}: {
  src: string;
  titre: string;
  /** Durée lisible, par exemple « 23 s ». */
  duree?: string;
  caption: ReactNode;
}) {
  return (
    <figure className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden my-6">
      <div className="p-5 space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-sm font-semibold text-slate-200">{titre}</span>
          {duree && (
            <span className="text-xs text-slate-500 whitespace-nowrap">
              {duree}
            </span>
          )}
        </div>
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <audio controls preload="none" src={src} className="w-full">
          Votre navigateur ne sait pas lire les fichiers audio.{" "}
          <a href={src} className="text-cyan-400 hover:underline">
            Télécharger l&apos;extrait
          </a>
          .
        </audio>
      </div>
      <figcaption className="text-sm text-slate-400 leading-relaxed p-5 border-t border-slate-800/60">
        {caption}
      </figcaption>
    </figure>
  );
}
