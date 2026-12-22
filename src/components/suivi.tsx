"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CHOICE_EVENT, readChoice, sendSuivi, writeChoice } from "@/lib/suivi";

/* Suivi en direct dans le CRM : bandeau de choix, puis pages vues, temps actif et clics importants. */

const BEAT_MS = 20_000;

const TEXTES = {
  fr: {
    titre: "On suit votre visite ?",
    texte:
      "Si vous acceptez, nous enregistrons les pages que vous consultez. Si vous venez d'un de nos emails ou nous écrivez, nous les relions à vos coordonnées pour mieux vous répondre.",
    oui: "Accepter",
    non: "Refuser",
    plus: "En savoir plus",
    lien: "/politique-de-confidentialite",
    modifier: "Modifier mon choix",
  },
  es: {
    titre: "¿Seguimos tu visita?",
    texte:
      "Si aceptas, registramos las páginas que consultas. Si llegas desde uno de nuestros emails o nos escribes, las vinculamos a tus datos de contacto para responderte mejor.",
    oui: "Aceptar",
    non: "Rechazar",
    plus: "Más información",
    lien: "/es/politica-de-privacidad",
    modifier: "Cambiar mi elección",
  },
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
  // Rendu serveur : « non », pour ne jamais afficher le bandeau avant de connaître le choix.
  const choice = useSyncExternalStore(subscribe, readChoice, () => "non" as const);
  const t = TEXTES[/^\/es(\/|$)/.test(pathname) ? "es" : "fr"];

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

  if (choice !== null) return null;
  const bouton =
    "flex-1 rounded-full border border-white/25 px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-pink/80 hover:bg-pink/10";
  return (
    <section
      aria-label={t.titre}
      className="fixed inset-x-3 bottom-3 z-[60] rounded-2xl border border-white/15 bg-ink-soft p-4 shadow-2xl sm:right-auto sm:left-4 sm:max-w-sm"
    >
      <p className="font-semibold text-foreground">{t.titre}</p>
      <p className="mt-1.5 text-sm text-foreground/70">
        {t.texte}{" "}
        <Link href={t.lien} className="underline underline-offset-2 hover:text-foreground">
          {t.plus}
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => writeChoice("non")} className={bouton}>
          {t.non}
        </button>
        <button type="button" onClick={() => writeChoice("oui")} className={bouton}>
          {t.oui}
        </button>
      </div>
    </section>
  );
}

/** Dans la politique de confidentialité : réaffiche le bandeau et efface l'identifiant. */
export function ModifierSuivi({ locale = "fr" }: { locale?: "fr" | "es" }) {
  return (
    <button type="button" onClick={() => writeChoice(null)} className="text-pink underline underline-offset-2 hover:text-pink/80">
      {TEXTES[locale].modifier}
    </button>
  );
}
