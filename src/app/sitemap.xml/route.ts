import { SITE_URL } from "@/lib/site";
import { hreflang, lien } from "@/lib/i18n";
import { OUTILS } from "@/lib/outils";
import { SECTEURS, cheminSecteur } from "@/lib/secteurs";
import { GUIDES, toutesLesPlateformes } from "@/lib/tracking";

/**
 * sitemap.xml — les pages indexables du site.
 *
 * /rendez-vous et /remerciements en sont volontairement absentes : noindex.
 *
 * Route écrite à la main plutôt que la convention `sitemap.ts` de Next : elle
 * seule permet de déclarer la feuille de style public/sitemap.css. Sans elle,
 * les balises xhtml:link font afficher à Chrome un bloc de texte illisible.
 * (Pas de XSLT : Chrome l'a retiré en novembre 2026.)
 *
 * Ni changefreq ni priority : Google les ignore.
 *
 * `lastmod` est la date du dernier changement de contenu, par section.
 * Ce n'est plus la date du build : avec 60 pages datées du même jour à chaque
 * déploiement, Google finit par ignorer le signal. À mettre à jour à la main
 * quand le contenu d'une section change vraiment.
 */
const MAJ = {
  accueil: "2026-11-21",
  parc: "2026-11-21",
  secteurs: "2026-11-21",
  outils: "2026-10-29",
  taggage: "2026-10-29",
  mentions: "2026-06-15",
  confidentialite: "2026-12-23",
} as const;

const PAGES: Array<{
  chemin: string;
  maj: string;
}> = [
  { chemin: "/", maj: MAJ.accueil },
  { chemin: "/accompagnement-marketing-digital-parc-de-loisir", maj: MAJ.parc },
  // Une page par secteur du loisir expérientiel.
  ...SECTEURS.map((s) => ({
    chemin: cheminSecteur(s.slug),
    maj: MAJ.secteurs,
  })),
  { chemin: "/logiciel-gestion-parc-de-loisirs", maj: MAJ.outils },
  { chemin: "/plan-de-taggage-parc-de-loisirs", maj: MAJ.taggage },
  // Les fiches outils évoluent au fil des réponses des éditeurs.
  ...OUTILS.map((o) => ({
    chemin: `/logiciel-gestion-parc-de-loisirs/${o.slug}`,
    maj: MAJ.outils,
  })),
  // Plans de taggage : une page pilier par outil couvert.
  ...GUIDES.map((g) => ({
    chemin: `/plan-de-taggage-parc-de-loisirs/${g.slug}`,
    maj: MAJ.taggage,
  })),
  // Puis une page par plateforme publicitaire.
  ...toutesLesPlateformes().map(({ slug, plateforme }) => ({
    chemin: `/plan-de-taggage-parc-de-loisirs/${slug}/${plateforme}`,
    maj: MAJ.taggage,
  })),
  { chemin: "/mentions-legales", maj: MAJ.mentions },
  { chemin: "/politique-de-confidentialite", maj: MAJ.confidentialite },
];

/** Version espagnole publiée le 20/11/2026 : sa date de mise à jour propre. */
const MAJ_ES = "2026-11-20";

const absolue = (chemin: string) => (chemin === "/" ? SITE_URL : `${SITE_URL}${chemin}`);

const echappe = (texte: string) =>
  texte.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function entree(chemin: string, maj: string, langues: [string, string][]): string {
  return [
    "  <url>",
    `    <loc>${echappe(absolue(chemin))}</loc>`,
    `    <lastmod>${maj}</lastmod>`,
    ...langues.map(
      ([langue, c]) =>
        `    <xhtml:link rel="alternate" hreflang="${langue}" href="${echappe(absolue(c))}"/>`,
    ),
    "  </url>",
  ].join("\n");
}

export const dynamic = "force-static";

/**
 * Chaque page française a sa jumelle espagnole sous /es. Les deux entrées
 * portent les hreflang croisés, en plus de ceux posés dans le <head>.
 * Les pages françaises d'abord, puis les espagnoles, dans le même ordre.
 */
export function GET(): Response {
  const fr: string[] = [];
  const es: string[] = [];
  for (const { chemin, maj } of PAGES) {
    const langues = Object.entries(hreflang(chemin)).filter(([l]) => l !== "x-default");
    fr.push(entree(chemin, maj, langues));
    const cheminEs = lien("es", chemin);
    if (cheminEs !== chemin) {
      es.push(entree(cheminEs, maj > MAJ_ES ? maj : MAJ_ES, langues));
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/css" href="/sitemap.css"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...fr,
    ...es,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
