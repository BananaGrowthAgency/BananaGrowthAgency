/* Suivi en direct (CRM) : actif dès l'arrivée, sans bandeau (décision de Benjamin, 23/12/2026).
   Un visiteur peut s'y opposer depuis la politique de confidentialité. Navigateur uniquement. */

import { readUtm } from "@/lib/utm";

const CHOICE = "bga-suivi"; // "oui" | "non"
const VISITOR = "bga-visiteur";
const MOI = "bga-moi"; // posé par « Ouvrir sans compter » du CRM : ce navigateur est à l'équipe
export const CHOICE_EVENT = "bga-suivi-choix";

type SuiviWindow = Window & { __bgaEmail?: string };

/** "non" seulement si le visiteur s'est opposé, ou si ce navigateur est à l'équipe. */
export function readChoice(): "oui" | "non" {
  try {
    return localStorage.getItem(MOI) || localStorage.getItem(CHOICE) === "non" ? "non" : "oui";
  } catch {
    return "non"; // stockage bloqué : pas d'identifiant possible
  }
}

/** S'opposer efface l'identifiant. */
export function writeChoice(choice: "oui" | "non") {
  try {
    localStorage.setItem(CHOICE, choice);
    if (choice === "non") localStorage.removeItem(VISITOR);
  } catch {
    /* stockage indisponible */
  }
  window.dispatchEvent(new Event(CHOICE_EVENT));
}

/** Identifiant du visiteur, créé à la première visite, sauf opposition. */
export function visitorId(): string | undefined {
  if (readChoice() !== "oui") return undefined;
  try {
    let id = localStorage.getItem(VISITOR);
    if (!id) localStorage.setItem(VISITOR, (id = crypto.randomUUID()));
    return id;
  } catch {
    return undefined;
  }
}

export function sendSuivi(event: { id: string; kind: "page" | "click"; path: string; label?: string; seconds?: number }) {
  const visitor = visitorId();
  if (!visitor) return;
  void fetch("/api/suivi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    keepalive: true, // part même si la page se ferme
    body: JSON.stringify({
      ...event,
      visitor,
      email: (window as SuiviWindow).__bgaEmail,
      referrer: document.referrer.startsWith(window.location.origin) ? "" : document.referrer,
      utm: readUtm(),
    }),
  }).catch(() => {});
}
