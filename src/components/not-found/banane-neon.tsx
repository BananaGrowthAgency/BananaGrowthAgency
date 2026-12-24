"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";

const IMAGE = "/logo/bananes-neon.webp";
const GRAVITE = 1500;
const ETAPES = 14;
/** Au-delà, un clic compte mais ne lance plus rien : la page reste fluide. */
const MAX_EN_VOL = 40;

const TEXTES: Record<Locale, { action: string; invite: string; compte: (n: number) => string }> = {
  fr: {
    action: "Lancer une banane",
    invite: "Cliquez dessus. Encore. Encore.",
    compte: (n) => `${n} banane${n > 1 ? "s" : ""} dans la nature`,
  },
  es: {
    action: "Lanzar un plátano",
    invite: "Haz clic. Otra vez. Y otra.",
    compte: (n) => `${n} plátano${n > 1 ? "s" : ""} en libertad`,
  },
};

const entre = (min: number, max: number) => min + Math.random() * (max - min);

let enVol = 0;

/** Une banane jaillit du point donné, retombe, puis disparaît. */
function lancer(x: number, y: number) {
  if (enVol >= MAX_EN_VOL) return;
  enVol += 1;
  const el = document.createElement("img");
  el.src = IMAGE;
  el.alt = "";
  el.setAttribute("aria-hidden", "true");
  el.className = "banane-volante";
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.width = `${entre(56, 104)}px`;
  document.body.appendChild(el);

  const elan = Math.min(1, Math.max(0.55, window.innerWidth / 1100));
  const vx = entre(-520, 520) * elan;
  const vy = entre(-950, -500) * elan;
  const tour = entre(-420, 420);
  const duree = entre(1.4, 1.9);
  const images = Array.from({ length: ETAPES + 1 }, (_, i) => {
    const p = i / ETAPES;
    const s = p * duree;
    return {
      transform: `translate(-50%, -50%) translate(${vx * s}px, ${vy * s + (GRAVITE * s * s) / 2}px) rotate(${tour * p}deg) scale(${Math.min(1, 0.2 + p * 6)})`,
      opacity: p < 0.72 ? 1 : Math.max(0, 1 - (p - 0.72) / 0.28),
    };
  });
  const fin = () => {
    el.remove();
    enVol -= 1;
  };
  el.animate(images, { duration: duree * 1000, fill: "both" }).finished.then(fin, fin);
}

/** Les bananes du logo : une seule part à chaque clic, il faut insister. */
export function BananeNeon({ langue }: { langue: Locale }) {
  const [compte, setCompte] = useState(0);
  const bananes = useRef<HTMLSpanElement>(null);
  const t = TEXTES[langue];

  const clic = () => {
    setCompte((n) => n + 1);
    const el = bananes.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const boite = el.getBoundingClientRect();
    lancer(boite.left + boite.width / 2, boite.top + boite.height / 2);
    el.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(.78) rotate(-14deg)" },
        { transform: "scale(1.16) rotate(10deg)" },
        { transform: "scale(1)" },
      ],
      { duration: 380, easing: "ease-out" },
    );
  };

  return (
    <div className="mt-1 flex flex-col items-center">
      <button
        type="button"
        onClick={clic}
        aria-label={t.action}
        className="banane-neon cursor-pointer touch-manipulation select-none rounded-full p-3 outline-none focus-visible:ring-2 focus-visible:ring-yellow"
      >
        <span ref={bananes} className="block">
          <Image
            src={IMAGE}
            alt=""
            width={427}
            height={391}
            priority
            unoptimized
            draggable={false}
            className="neon-on h-[clamp(8rem,30svh,15rem)] w-auto"
          />
        </span>
      </button>
      <p aria-live="polite" className="mt-2 text-base tabular-nums text-foreground/75">
        {compte === 0 ? t.invite : t.compte(compte)}
      </p>
    </div>
  );
}
