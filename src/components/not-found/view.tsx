"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { CtaButton } from "@/components/cta-button";
import { PARC_HREF } from "@/lib/site";
import { lien, localeDe, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { BananeNeon } from "./banane-neon";
import { TraineeNeon } from "./trainee-neon";

/*
 * Même blague que la 404 d'AlloCreator, dans la DA Banana : d'abord les bananes
 * à cliquer en plein écran, puis « blague à part » et deux sorties utiles.
 */

const TEXTES = {
  fr: {
    onglet: "Page introuvable",
    bravo: "Bien joué !",
    texte: "Vous êtes dans les 0,00001 % de nos visiteurs à trouver une page 404 sur notre site.",
    voici: "Pour vous récompenser, voici",
    bananes: "une banane",
    suite: "Bon, et sinon ?",
    bon: "Bon,",
    blague: "blague à part",
    aide: "Dites-nous qui vous êtes, on vous ramène au bon endroit.",
    accueil: "Je découvre l'agence",
    parc: "Je gère un parc de loisirs",
    mentions: "Mentions légales",
    confidentialite: "Politique de confidentialité",
  },
  es: {
    onglet: "Página no encontrada",
    bravo: "¡Bien hecho!",
    texte: "Eres del 0,00001 % de nuestros visitantes que encuentra una página 404 en nuestra web.",
    voici: "Como premio, aquí tienes",
    bananes: "un plátano",
    suite: "¿Y ahora qué?",
    bon: "Bueno,",
    blague: "bromas aparte",
    aide: "Dinos quién eres y te llevamos al sitio correcto.",
    accueil: "Descubro la agencia",
    parc: "Gestiono un parque de ocio",
    mentions: "Aviso legal",
    confidentialite: "Política de privacidad",
  },
} as const;

type Decor = { icone: string; taille: number; ou: CSSProperties; r: number };

const DECOR_BANANES: Decor[] = [
  { icone: "target", taille: 104, ou: { left: "9%", top: "20%" }, r: -8 },
  { icone: "geoloc", taille: 84, ou: { left: "18%", top: "47%" }, r: 8 },
  { icone: "video", taille: 92, ou: { left: "8%", top: "70%" }, r: -6 },
  { icone: "analytics", taille: 104, ou: { right: "9%", top: "20%" }, r: 7 },
  { icone: "influence", taille: 84, ou: { right: "18%", top: "46%" }, r: -7 },
  { icone: "rocket", taille: 96, ou: { right: "8%", top: "69%" }, r: 6 },
];

const DECOR_SUITE: Decor[] = [
  { icone: "growth", taille: 100, ou: { left: "11%", top: "20%" }, r: -7 },
  { icone: "partnership", taille: 100, ou: { left: "15%", top: "62%" }, r: 7 },
  { icone: "moneybag", taille: 88, ou: { right: "12%", top: "20%" }, r: 8 },
  { icone: "web", taille: 96, ou: { right: "15%", top: "62%" }, r: -8 },
];

/** Icônes néon qui flottent sur les côtés, à partir des grands écrans. */
function Icones({ decors }: { decors: Decor[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
      {decors.map(({ icone, taille, ou, r }, i) => (
        <div
          key={icone}
          className="animate-float absolute motion-reduce:animate-none"
          style={{ ...ou, animationDelay: `${-i * 1.3}s`, ["--float-dur" as string]: `${6 + (i % 3)}s` }}
        >
          <Image
            src={`/canva/icons/${icone}.png`}
            alt=""
            width={taille}
            height={taille}
            className="object-contain"
            style={{ width: taille, height: taille, rotate: `${r}deg` }}
          />
        </div>
      ))}
    </div>
  );
}

const sansAbonnement = () => () => {};

/** La page est générée une seule fois, en français : la langue se lit dans l'adresse. */
function useLangue(): Locale {
  return useSyncExternalStore(
    sansAbonnement,
    () => localeDe(window.location.pathname),
    () => "fr",
  );
}

const TITRE = "font-display font-bold uppercase tracking-tight text-foreground";

export function NotFoundView() {
  const langue = useLangue();
  const t = TEXTES[langue];

  return (
    // data-page-404 : globals.css masque la version française le temps que
    // l'espagnole la remplace sur une adresse en /es.
    <div data-page-404={langue} lang={langue}>
      <Navbar chemin={lien(langue, "/")} />

      <main>
        <section className="relative flex min-h-svh flex-col items-center overflow-hidden px-5 pb-6 pt-28 text-center">
          <div className="pointer-events-none absolute inset-0 bg-grid" />
          <TraineeNeon />
          <Icones decors={DECOR_BANANES} />

          <div className="relative flex w-full flex-1 flex-col items-center justify-center">
            <p className="rounded-full border border-pink/35 bg-ink/60 px-4 py-1.5 text-sm font-medium text-foreground/80">
              404 · {t.onglet}
            </p>
            <p className="mt-5 max-w-xl text-pretty text-base text-foreground/75 md:text-lg">
              <strong className="font-semibold text-foreground">{t.bravo}</strong> {t.texte}
            </p>
            <h1 className={cn(TITRE, "mt-6")}>
              {/* En espagnol, l'accent de « PLÁTANO » dépasse : il lui faut de l'air. */}
              <span
                className={cn(
                  "block text-[clamp(1.7rem,min(4.5vw,6svh),3.2rem)] leading-none",
                  langue === "es" && "mb-[0.4em]",
                )}
              >
                {t.voici}
              </span>{" "}
              <span className="text-spectrum text-[clamp(4.2rem,min(12vw,16svh),8.5rem)] leading-none">{t.bananes}</span>
            </h1>
            <BananeNeon langue={langue} />
          </div>

          <a
            href="#blague-a-part"
            className="relative mt-5 inline-flex flex-col items-center gap-1 text-sm font-medium text-foreground/70 transition-colors hover:text-pink"
          >
            {t.suite}
            <ArrowDown aria-hidden className="h-5 w-5 animate-bounce text-yellow motion-reduce:animate-none" />
          </a>
        </section>

        <section
          id="blague-a-part"
          className="relative flex min-h-[80svh] flex-col items-center justify-center overflow-hidden border-t border-white/10 px-5 py-24 text-center"
        >
          <div className="pointer-events-none absolute inset-0 bg-spectrum-radial opacity-60" />
          <TraineeNeon />
          <Icones decors={DECOR_SUITE} />

          <div className="relative w-full">
            <h2 className={cn(TITRE, "text-balance text-[clamp(2.8rem,8vw,5.5rem)] leading-[0.95]")}>
              {t.bon} <span className="text-spectrum">{t.blague}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-pretty text-base text-foreground/75 md:text-lg">{t.aide}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CtaButton href={lien(langue, PARC_HREF)} className="w-full max-w-xs sm:w-auto sm:px-8 sm:py-4 sm:text-base">
                {t.parc}
              </CtaButton>
              <CtaButton
                href={lien(langue, "/")}
                variant="ghost"
                className="w-full max-w-xs bg-ink/60 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
              >
                {t.accueil}
              </CtaButton>
            </div>
          </div>
        </section>
      </main>

      {/* Pied de page court : le complet embarque les textes de tous les secteurs. */}
      <footer className="relative flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 bg-ink px-5 py-7 text-sm text-foreground/60">
        <span>© Banana Growth Agency</span>
        <Link href={lien(langue, "/mentions-legales")} className="transition-colors hover:text-pink">
          {t.mentions}
        </Link>
        <Link href={lien(langue, "/politique-de-confidentialite")} className="transition-colors hover:text-pink">
          {t.confidentialite}
        </Link>
      </footer>
    </div>
  );
}
