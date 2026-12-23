"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { CHOICE_EVENT, readChoice, sendSuivi, writeChoice } from "@/lib/suivi";

/* Suivi en direct dans le CRM : pages vues, temps actif et clics importants. Aucun bandeau. */

const BEAT_MS = 20_000;

const TEXTES = {
  fr: { arreter: "Ne pas suivre ma visite", reprendre: "Suivi désactivé. Le réactiver" },
  es: { arreter: "No seguir mi visita", reprendre: "Seguimiento desactivado. Reactivarlo" },
} as const;

function subscribe(cb: () => void) {
  window.addEventListener(CHOICE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHOICE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Clics qui comptent : rendez-vous, contact, WhatsApp, téléphone, email, liens sortants. */
function clickLabel(target: EventTarget | null): string | null {
  const a = target instanceof Element ? target.closest("a") : null;
  if (!a) return null;
  const important =
    /^(tel|mailto):/.test(a.href) ||
    a.hash === "#contact" ||
    /^\/(es\/)?(rendez-vous|cita)/.test(a.pathname) ||
    a.host !== window.location.host;
  if (!important) return null;
  return (a.textContent?.replace(/\s+/g, " ").trim() || a.getAttribute("aria-label") || a.href).slice(0, 100);
}

export function Suivi() {
  const pathname = usePathname();
  // Rendu serveur : « non », le suivi démarre une fois le choix du navigateur lu.
  const choice = useSyncExternalStore(subscribe, readChoice, () => "non" as const);

  useEffect(() => {
    if (choice !== "oui") return;
    const id = crypto.randomUUID();
    let active = 0;
    let since = document.hidden ? null : performance.now();
    const seconds = () => (active + (since === null ? 0 : performance.now() - since)) / 1000;
    const send = () => sendSuivi({ id, kind: "page", path: pathname, seconds: seconds() });

    if (since !== null) send();
    const timer = setInterval(() => since !== null && send(), BEAT_MS);
    const onVisibility = () => {
      if (document.hidden) {
        send();
        if (since !== null) active += performance.now() - since;
        since = null;
      } else {
        since = performance.now();
        send();
      }
    };
    const onClick = (e: MouseEvent) => {
      const label = clickLabel(e.target);
      if (label) sendSuivi({ id: crypto.randomUUID(), kind: "click", path: pathname, label });
    };
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("click", onClick, true);
    return () => {
      if (since !== null) send();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("click", onClick, true);
    };
  }, [choice, pathname]);

  return null;
}

/** Dans la politique de confidentialité : s'opposer au suivi, ou le réactiver. */
export function ModifierSuivi({ locale = "fr" }: { locale?: "fr" | "es" }) {
  const choice = useSyncExternalStore(subscribe, readChoice, () => "oui" as const);
  return (
    <button
      type="button"
      onClick={() => writeChoice(choice === "oui" ? "non" : "oui")}
      className="text-pink underline underline-offset-2 hover:text-pink/80"
    >
      {TEXTES[locale][choice === "oui" ? "arreter" : "reprendre"]}
    </button>
  );
}
