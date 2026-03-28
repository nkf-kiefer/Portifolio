"use client";

import { useEffect, useRef } from "react";

type StarTier = 0 | 1 | 2;

type Star = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  z: number;
  tw: number;
  ph: number;
  tier: StarTier;
  glow: boolean;
};

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function initStars(w: number, h: number, count: number): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    const z = Math.random();
    const r = Math.random();
    let tier: StarTier = 0;
    if (r > 0.78) tier = 1;
    if (r > 0.94) tier = 2;
    const glow = tier === 2 && Math.random() < 0.55;
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * (1.8 + z * 2.8),
      vy: (Math.random() - 0.5) * (1.4 + z * 2.2),
      z,
      tw: 0.9 + Math.random() * (tier === 0 ? 2.2 : 3.2),
      ph: Math.random() * Math.PI * 2,
      tier,
      glow,
    });
  }
  return stars;
}

type Props = {
  reveal: number;
  active: boolean;
};

/**
 * Campo estrelado: maioria fina, algumas médias, poucas com glow; twinkle e parallax leves.
 */
export function StarBackground({ reveal, active }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const lastRef = useRef<number>(0);
  const travelRef = useRef(0);
  const revealRef = useRef(reveal);

  useEffect(() => {
    revealRef.current = reveal;
  }, [reveal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let raf = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const n = Math.min(240, Math.floor((w * h) / 7500));
      starsRef.current = initStars(w, h, n);
    };

    resize();
    window.addEventListener("resize", resize);

    const loop = (now: number) => {
      const reveal = revealRef.current;
      const dt = Math.min(0.05, lastRef.current ? (now - lastRef.current) / 1000 : 0.016);
      lastRef.current = now;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2;
      const cy = h / 2;

      travelRef.current += dt * reveal * 0.28;
      const hyperscale = 1 + easeOutCubic(reveal) * 0.042 + Math.sin(travelRef.current * 0.35) * 0.006;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      const revealEased = easeOutCubic(reveal);
      if (revealEased > 0 && revealEased < 0.22) {
        const dip = (1 - revealEased / 0.22) * 0.28;
        ctx.fillStyle = `rgba(0,0,0,${dip})`;
        ctx.fillRect(0, 0, w, h);
      }

      const t = now * 0.001;
      const stars = starsRef.current;

      for (const s of stars) {
        const speed = 0.1 + s.z * 0.9;
        s.x += s.vx * dt * speed * 0.38;
        s.y += s.vy * dt * speed * 0.38;
        if (s.x < 0) s.x += w;
        if (s.x > w) s.x -= w;
        if (s.y < 0) s.y += h;
        if (s.y > h) s.y -= h;

        const dx = s.x - cx;
        const dy = s.y - cy;
        const sx = cx + dx * hyperscale;
        const sy = cy + dy * hyperscale;

        const tw = 0.52 + 0.48 * Math.sin(t * s.tw + s.ph);
        const tierMul = s.tier === 0 ? 0.85 : s.tier === 1 ? 1.05 : 1.2;
        let a = (0.18 + s.z * 0.52) * tw * revealEased * tierMul;
        if (s.glow) a = Math.min(1, a * 1.35);

        if (a < 0.015) continue;

        const x = sx;
        const y = sy;
        const blue = s.glow ? 255 : 220 + s.z * 28;
        const g = s.glow ? 252 : 228 + s.z * 22;
        const r = s.glow ? 255 : 210 + s.z * 28;

        if (s.glow) {
          const gsize = s.tier === 2 ? 6 : 4;
          ctx.fillStyle = `rgba(${r},${g},${blue},${a * 0.12})`;
          ctx.fillRect(x - gsize / 2, y - gsize / 2, gsize, gsize);
          ctx.fillStyle = `rgba(${r},${g},${blue},${a * 0.2})`;
          ctx.fillRect(x - 1.5, y - 1.5, 4, 4);
        }

        if (s.tier === 0) {
          ctx.fillStyle = `rgba(${r},${g},${Math.min(255, blue + 6)},${a})`;
          ctx.fillRect(Math.floor(x), Math.floor(y), 1, 1);
        } else if (s.tier === 1) {
          ctx.fillStyle = `rgba(${r},${g},${blue},${a * 0.85})`;
          ctx.fillRect(Math.floor(x) - 1, Math.floor(y), 2, 1);
          ctx.fillRect(Math.floor(x), Math.floor(y) - 1, 1, 2);
        } else {
          ctx.fillStyle = `rgba(${r},${g},${blue},${a})`;
          ctx.fillRect(Math.floor(x) - 1, Math.floor(y) - 1, 2, 2);
        }
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden
    />
  );
}
