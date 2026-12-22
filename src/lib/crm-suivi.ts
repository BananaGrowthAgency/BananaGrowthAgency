import "server-only";

/* Appels au CRM pour le suivi et les propositions. Le secret partagé ne quitte pas le serveur. */

const ENDPOINT = process.env.CRM_SUIVI_ENDPOINT ?? "https://crm.banana-growth.agency/api/suivi";

function headers() {
  return {
    Authorization: `Bearer ${process.env.CONTACT_FORM_SECRET}`,
    ...(process.env.CRM_BYPASS_TOKEN && { "x-vercel-protection-bypass": process.env.CRM_BYPASS_TOKEN }),
  };
}

/** Statut de la réponse, ou null si le CRM est injoignable. */
export async function envoyerSuivi(body: string): Promise<number | null> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { ...headers(), "Content-Type": "application/json" },
    body,
  }).catch(() => null);
  return res?.status ?? null;
}

export type Proposition = { title: string; css: string; slides: { id: string; title: string; html: string }[] };

/** null : lien inconnu ou coupé. Lève une erreur si le CRM ne répond pas. */
export async function lireProposition(jeton: string): Promise<Proposition | null> {
  const res = await fetch(`${ENDPOINT}?proposition=${encodeURIComponent(jeton)}`, { headers: headers(), cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`CRM ${res.status}`);
  return res.json();
}
