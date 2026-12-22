/* Suivi en direct (CRM) : rien n'est créé ni envoyé tant que le visiteur n'a pas accepté.
   Navigateur uniquement. */

import { readUtm } from "@/lib/utm";

const CHOICE = "bga-suivi"; // "oui" | "non"
const VISITOR = "bga-visiteur";
const MOI = "bga-moi"; // posé par « Ouvrir sans compter » du CRM : ce navigateur est à l'équipe
export const CHOICE_EVENT = "bga-suivi-choix";

type SuiviWindow = Window & { __bgaEmail?: string };

export function readChoice(): "oui" | "non" | null {
  try {
    if (localStorage.getItem(MOI)) return "non";
    const v = localStorage.getItem(CHOICE);
    return v === "oui" || v === "non" ? v : null;
  } catch {
    return "non"; // stockage bloqué : on ne suit pas, on ne redemande pas
  }
}

/** null = redemander. Refuser ou redemander efface l'identifiant. */
export function writeChoice(choice: "oui" | "non" | null) {
  try {
    if (choice) localStorage.setItem(CHOICE, choice);
    else localStorage.removeItem(CHOICE);
    if (choice === "oui") {
      if (!localStorage.getItem(VISITOR)) localStorage.setItem(VISITOR, crypto.randomUUID());
    } else localStorage.removeItem(VISITOR);
  } catch {
    /* stockage indisponible */
  }
  window.dispatchEvent(new Event(CHOICE_EVENT));
}

/** Identifiant du visiteur, seulement s'il a accepté. */
export function visitorId(): string | undefined {
  if (readChoice() !== "oui") return undefined;
  try {
    return localStorage.getItem(VISITOR) ?? undefined;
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
