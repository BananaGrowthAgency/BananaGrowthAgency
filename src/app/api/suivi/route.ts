import { envoyerSuivi } from "@/lib/crm-suivi";

// Suivi en direct du site et des propositions → CRM (crm.banana-growth.agency/api/suivi).
// Le navigateur ne parle qu'à cette route.

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit/i;
const MAX_BODY = 4000;

export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  // Uniquement depuis nos propres pages.
  if (request.headers.get("sec-fetch-site") !== "same-origin") return done;
  if (BOTS.test(request.headers.get("user-agent") ?? "")) return done;
  if (!process.env.CONTACT_FORM_SECRET) return done;
  const body = await request.text();
  if (!body || body.length > MAX_BODY) return done;

  const status = await envoyerSuivi(body);
  // Le suivi ne doit jamais gêner la visite : on trace l'échec, le visiteur ne voit rien.
  if (status === null || status >= 400) console.error("[suivi] refus du CRM", status ?? "injoignable");
  return done;
}
