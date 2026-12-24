"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { localeDe } from "@/lib/i18n";

/* Pop-up de vœux de fin d'année : l'animation vit dans public/voeux.html.
   Une seule fois par visiteur, et elle s'éteint toute seule après les fêtes.
   ?voeux=1 dans l'adresse la rouvre à volonté pour la montrer ou la tester. */

const FIN = Date.parse("2027-01-02T00:00:00+01:00");
const CLE = "voeux-2026-vus";
const DELAI_MS = 2000;

/** Prise de rendez-vous, remerciements et pages légales : on ne dérange pas. */
const SANS_POPUP =
  /^\/(es\/)?(rendez-vous|cita|remerciements|gracias|mentions-legales|aviso-legal|politi)/;

const TEXTES = {
  fr: { titre: "Joyeuses fêtes", fermer: "Fermer" },
  es: { titre: "Felices fiestas", fermer: "Cerrar" },
} as const;

function dejaVu() {
  try {
    return localStorage.getItem(CLE) !== null;
  } catch {
    return false;
  }
}

function noterVu() {
  try {
    localStorage.setItem(CLE, "1");
  } catch {
    // Stockage bloqué : la pop-up pourra revenir, sans gravité.
  }
}

export function PopupVoeux() {
  const pathname = usePathname();
  const [ouverte, setOuverte] = useState(false);
  const dialogue = useRef<HTMLDialogElement>(null);
  const locale = localeDe(pathname);
  const t = TEXTES[locale];

  useEffect(() => {
    const forcee = new URLSearchParams(window.location.search).has("voeux");
    if (!forcee && (Date.now() > FIN || dejaVu() || SANS_POPUP.test(pathname))) return;
    const minuteur = setTimeout(() => setOuverte(true), forcee ? 0 : DELAI_MS);
    return () => clearTimeout(minuteur);
  }, [pathname]);

  useEffect(() => {
    if (!ouverte) return;
    noterVu();
    dialogue.current?.showModal();
    const surMessage = (e: MessageEvent) => {
      if (e.origin === window.location.origin && e.data === "voeux:fermer") setOuverte(false);
    };
    window.addEventListener("message", surMessage);
    return () => window.removeEventListener("message", surMessage);
  }, [ouverte]);

  if (!ouverte) return null;

  return (
    <dialog
      ref={dialogue}
      aria-label={t.titre}
      onClose={() => setOuverte(false)}
      onClick={(e) => e.target === e.currentTarget && setOuverte(false)}
      className="fixed inset-0 m-auto aspect-[9/15] max-h-[84dvh] w-[min(92vw,26rem)] overflow-hidden rounded-3xl border border-pink/60 bg-[#06040f] p-0 shadow-[0_0_60px_rgba(255,46,154,.45)] backdrop:bg-[#06040f]/75 backdrop:backdrop-blur-sm sm:aspect-video sm:w-[min(92vw,60rem,142dvh)]"
    >
      <iframe
        src={locale === "es" ? "/voeux.html?l=es" : "/voeux.html"}
        title={t.titre}
        className="absolute inset-0 block h-full w-full border-0"
      />
      <button
        type="button"
        onClick={() => setOuverte(false)}
        aria-label={t.fermer}
        className="absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full bg-[#110c1d]/90 text-white ring-1 ring-white/40 transition hover:bg-pink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
      >
        <X aria-hidden className="size-5" />
      </button>
    </dialog>
  );
}
