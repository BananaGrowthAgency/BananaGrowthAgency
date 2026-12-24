import type { Metadata } from "next";
import { NotFoundLoader } from "@/components/not-found/loader";

/**
 * Page 404 de tout le site, en français et en espagnol.
 *
 * Next recopie ce fichier dans le code de toutes les pages : il ne contient
 * donc qu'un chargeur, la vraie page n'est téléchargée que sur une 404.
 */
export const metadata: Metadata = {
  // Titre commun aux deux langues : la page est générée une seule fois.
  title: "404 | Banana Growth",
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundLoader />;
}
