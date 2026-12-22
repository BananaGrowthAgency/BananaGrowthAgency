import { lireProposition } from "@/lib/crm-suivi";
import { pageIndisponible, pageProposition } from "@/lib/proposition-page";

// Page HTML complète, hors du layout du site : ni GTM ni pixel ne doivent lire ce lien secret.
export async function GET(_request: Request, { params }: { params: Promise<{ jeton: string }> }) {
  const { jeton } = await params;
  const nonce = crypto.randomUUID();
  let status = 200;
  let html: string;
  try {
    const proposition = await lireProposition(jeton);
    if (!proposition) status = 404;
    html = proposition ? pageProposition(proposition, jeton, nonce) : pageIndisponible("Cette proposition n’est plus en ligne");
  } catch (e) {
    console.error("[proposition]", e);
    status = 503;
    html = pageIndisponible("Proposition momentanément indisponible");
  }
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Referrer-Policy": "no-referrer",
      "X-Frame-Options": "DENY",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": `default-src 'none'; img-src 'self' https: data:; style-src 'unsafe-inline'; font-src 'self'; script-src 'nonce-${nonce}'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
    },
  });
}
