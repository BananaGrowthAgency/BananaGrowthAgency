"use client";

import { useEffect, useRef } from "react";

/**
 * Traînée de néon rose qui suit la souris sur la section qui la contient,
 * derrière le texte (reprise d'AlloCreator). Seulement avec une vraie souris,
 * et jamais si le visiteur a réduit les animations. Le dessin s'arrête dès que
 * la lumière s'est éteinte : rien ne tourne quand la souris ne bouge pas.
 */

/** Durée de vie de la lumière derrière la souris. */
const LIFE_MS = 650;
/** Rayon du halo à la tête de la traînée, et écart entre deux points de lumière. */
const HALO_PX = 54;
const STEP_PX = 7;
/** Une étincelle tous les N points environ. */
const SPARK_EVERY = 7;
const SPARK_MS = 900;
const MAX_POINTS = 420;
/** Finesse du dessin : inutile d'aller plus loin pour une lueur floue. */
const MAX_DPR = 1.5;

interface Light {
  x: number;
  y: number;
  born: number;
}
/** Point du trajet, avec le point précédent pour tracer un filet continu. */
interface Point extends Light {
  fromX: number;
  fromY: number;
}
interface Spark extends Light {
  vx: number;
  vy: number;
  size: number;
}

/** Lueur ronde dessinée une seule fois, puis tamponnée le long du trajet. */
const makeGlow = () => {
  const size = 128;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255, 190, 225, 0.95)");
  gradient.addColorStop(0.14, "rgba(255, 46, 154, 0.55)");
  gradient.addColorStop(0.45, "rgba(255, 46, 154, 0.14)");
  gradient.addColorStop(1, "rgba(255, 122, 24, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
};

export function TraineeNeon() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const glow = makeGlow();
    if (!glow) return;

    let points: Point[] = [];
    let sparks: Spark[] = [];
    let last: { x: number; y: number } | null = null;
    let lastAt = 0;
    let stamped = 0;
    let frame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      width = section.clientWidth;
      height = section.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const stamp = (x: number, y: number, radius: number, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.drawImage(glow, x - radius, y - radius, radius * 2, radius * 2);
    };

    const draw = (now: number) => {
      points = points.filter((p) => now - p.born < LIFE_MS);
      sparks = sparks.filter((s) => now - s.born < SPARK_MS);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "#ff8cc8";
      for (const p of points) {
        const life = Math.max(0, 1 - (now - p.born) / LIFE_MS);
        stamp(p.x, p.y, HALO_PX * (0.25 + 0.75 * life), 0.6 * life * life);
        // Filet lumineux au centre : des segments bout à bout, pas des points.
        ctx.globalAlpha = 0.9 * life * life;
        ctx.lineWidth = 0.5 + 3.5 * life;
        ctx.beginPath();
        ctx.moveTo(p.fromX, p.fromY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      for (const s of sparks) {
        const age = now - s.born;
        const life = Math.max(0, 1 - age / SPARK_MS);
        const t = age / 1000;
        stamp(s.x + s.vx * t, s.y + s.vy * t + 60 * t * t, s.size * (0.4 + 0.6 * life), life);
      }
      frame = points.length || sparks.length ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduced.matches) {
        last = null;
        return;
      }
      const box = section.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      const now = performance.now();
      const from = last ?? { x, y };
      const distance = Math.hypot(x - from.x, y - from.y);
      const steps = Math.min(60, Math.floor(distance / STEP_PX));
      // Trop près du dernier point : on attend, pour ne pas empiler la lumière.
      if (last && steps === 0) return;
      const count = Math.max(1, steps);
      let previous = from;
      for (let i = 1; i <= count; i += 1) {
        const p = i / count;
        // Entre deux mouvements de souris, on étale aussi l'âge : la queue s'éteint en dégradé.
        const born = now - Math.min(now - lastAt, 40) * (1 - p);
        const point = { x: from.x + (x - from.x) * p, y: from.y + (y - from.y) * p, born };
        points.push({ ...point, fromX: previous.x, fromY: previous.y });
        previous = point;
        stamped += 1;
        if (stamped % SPARK_EVERY === 0) {
          sparks.push({
            ...point,
            vx: (Math.random() - 0.5) * 90,
            vy: (Math.random() - 0.7) * 70,
            size: 4 + Math.random() * 7,
          });
        }
      }
      if (points.length > MAX_POINTS) points = points.slice(-MAX_POINTS);
      last = { x, y };
      lastAt = now;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onLeave = () => {
      last = null;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(section);
    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
