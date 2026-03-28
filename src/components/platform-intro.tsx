"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  disposePlatformAudio,
  fadeOutPlatformAudio,
  playBumpSound,
  playCoinSound,
  playJumpSound,
  playLevelCompleteSound,
  playPowerUpSound,
  resumePlatformAudio,
  startIntroAmbientMusic,
  stopIntroAmbientMusic,
} from "@/lib/platform-intro-audio";
import { useLocale } from "@/context/locale-context";

const W = 320;
const H = 180;
const GROUND_LINE = 148;
const HERO_W = 12;
const HERO_H = 16;

/** Paleta retrô (céu, grama, tijolos, ouro) — independente do tema do site. */
const COL = {
  skyT: "#5eb3e8",
  skyB: "#2a8cdb",
  cloud: "rgba(255,255,255,0.92)",
  cloudSh: "rgba(230,240,255,0.55)",
  grass: "#3d9a3d",
  grassDark: "#2d7a32",
  grassHi: "#5fc85f",
  dirt: "#6b4423",
  dirtDeep: "#4a2f18",
  dirtLine: "#8b5a2b",
  brickA: "#8b6224",
  brickB: "#a67c3a",
  brickHi: "#d4a574",
  brickMortar: "#5c3d1e",
  qBlock: "#e8a317",
  qBlockHi: "#f5d56a",
  qMark: "#fff8e0",
  coin: "#ffd54a",
  coinSh: "#c98a10",
  coinGlint: "#fff8dc",
  skin: "#e8b896",
  suit: "#2e7d4a",
  pants: "#5d4037",
  hat: "#4e342e",
  shoe: "#3e2723",
  hud: "#fffef0",
  hudBg: "rgba(0,0,0,0.35)",
  dust: "#c4a574",
  dust2: "#8d6e4a",
  stone: "#6d5c4d",
  stoneHi: "#9a8b7a",
  portalCore: "#7ecbff",
};

const T_FINISH = 13200;
const T_LEVEL_TEXT = 10600;
const T_VIGNETTE = 11800;
const LEVEL_TITLE = "LEVEL COMPLETED";

function clamp01(u: number) {
  return Math.max(0, Math.min(1, u));
}

function lerp(a: number, b: number, u: number) {
  return a + (b - a) * u;
}

function ease(u: number) {
  return u * u * (3 - 2 * u);
}

function jumpArc(
  ms: number,
  t0: number,
  dur: number,
  x0: number,
  x1: number,
  yFoot0: number,
  yFoot1: number,
  peak: number,
) {
  const u = ease(clamp01((ms - t0) / dur));
  const x = lerp(x0, x1, u);
  const base = lerp(yFoot0, yFoot1, u);
  const y = base - Math.sin(u * Math.PI) * peak;
  return { x, y };
}

function drawPixel(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  c.fillStyle = color;
  c.fillRect(x | 0, y | 0, w | 0, h | 0);
}

function drawBrickPlatform(c: CanvasRenderingContext2D, x: number, yTop: number, w: number, h: number) {
  for (let iy = 0; iy < h; iy += 4) {
    for (let ix = 0; ix < w; ix += 8) {
      const alt = ((ix / 8 + iy / 4) & 1) === 0;
      drawPixel(c, x + ix, yTop + iy, 8, 3, alt ? COL.brickA : COL.brickB);
      drawPixel(c, x + ix, yTop + iy + 3, 8, 1, COL.brickMortar);
    }
  }
  drawPixel(c, x, yTop, w, 2, COL.brickHi);
}

/** Aventureiro pixel — personagem original. */
function drawHero(
  c: CanvasRenderingContext2D,
  footX: number,
  footY: number,
  facing: 1 | -1,
  walkFrame: number,
  glow: number,
) {
  const x0 = (footX - HERO_W / 2) | 0;
  const y0 = (footY - HERO_H) | 0;
  const flip = facing;

  c.save();
  if (flip < 0) {
    c.translate(x0 + HERO_W, y0);
    c.scale(-1, 1);
    c.translate(-x0, -y0);
  }

  if (glow > 0) {
    c.shadowColor = `rgba(255, 210, 80, ${0.35 + glow * 0.5})`;
    c.shadowBlur = 6 + glow * 14;
  }

  drawPixel(c, x0 + 2, y0, 8, 3, COL.hat);
  drawPixel(c, x0 + 1, y0 + 3, 10, 2, COL.hat);
  drawPixel(c, x0 + 3, y0 + 5, 6, 4, COL.skin);
  drawPixel(c, x0 + 4, y0 + 7, 1, 1, COL.shoe);
  drawPixel(c, x0 + 7, y0 + 7, 1, 1, COL.shoe);
  drawPixel(c, x0 + 3, y0 + 9, 6, 5, COL.suit);
  drawPixel(c, x0 + 4, y0 + 11, 4, 3, COL.pants);
  const arm = walkFrame % 2 === 0 ? 0 : 1;
  drawPixel(c, x0 + 1, y0 + 10 + arm, 2, 3, COL.skin);
  drawPixel(c, x0 + 9, y0 + 10 + (1 - arm), 2, 3, COL.skin);
  drawPixel(c, x0 + 3, y0 + 14, 2, 2, COL.pants);
  drawPixel(c, x0 + 7, y0 + 14, 2, 2, COL.pants);

  c.restore();
  c.shadowBlur = 0;
}

function drawCoin(
  c: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  spin: number,
  pop: number,
  time: number,
) {
  const r = 4 + pop * 2;
  const ox = Math.sin(spin) * 1.5;
  const shine = 0.5 + 0.5 * Math.sin(time * 0.018 + cx * 0.15);
  const glint = shine > 0.92;

  c.fillStyle = COL.coinSh;
  c.fillRect((cx - r + ox) | 0, (cy - r) | 0, (r * 2) | 0, (r * 2) | 0);
  c.fillStyle = COL.coin;
  c.fillRect((cx - r + 1 + ox) | 0, (cy - r + 1) | 0, (r * 2 - 2) | 0, (r * 2 - 2) | 0);
  c.fillStyle = glint ? COL.coinGlint : "#ffe566";
  c.fillRect((cx - 1 + ox) | 0, (cy - r + 1) | 0, 2, (r * 2 - 2) | 0);
  if (glint) {
    c.fillStyle = "#ffffff";
    c.fillRect((cx - r + 2 + ox) | 0, (cy - r + 2) | 0, 2, 2);
  }
}

function drawQuestionBlock(c: CanvasRenderingContext2D, bx: number, by: number, bump: number) {
  const y = by - (bump > 0 ? bump * 6 : 0);
  drawPixel(c, bx, y, 14, 14, "#b8730a");
  drawPixel(c, bx + 1, y + 1, 12, 12, COL.qBlock);
  drawPixel(c, bx + 2, y + 2, 10, 10, COL.qBlockHi);
  c.fillStyle = COL.qMark;
  c.fillRect(bx + 5, y + 3, 4, 2);
  c.fillRect(bx + 6, y + 5, 2, 5);
  c.fillRect(bx + 5, y + 10, 4, 2);
}

function drawBonusBrick(c: CanvasRenderingContext2D, bx: number, by: number, bump: number, flash: number) {
  const y = by - (bump > 0 ? bump * 5 : 0);
  const pulse = flash > 0.5 ? 1.08 : 1;
  const o = ((1 - pulse) * 7) | 0;
  drawBrickPlatform(c, bx + o, y + o, 14 - o * 2, 14 - o * 2);
  if (flash > 0.5) {
    drawPixel(c, bx + 5, y + 5, 4, 4, COL.coinGlint);
  }
}

function drawStoneArch(c: CanvasRenderingContext2D, bx: number, by: number, pulse: number) {
  const a = 0.55 + Math.sin(pulse) * 0.35;
  drawPixel(c, bx, by, 20, 52, COL.stone);
  drawPixel(c, bx + 2, by + 2, 16, 48, COL.dirtDeep);
  c.fillStyle = `rgba(126, 203, 255, ${a})`;
  c.fillRect(bx + 6, by + 8, 8, 36);
  drawPixel(c, bx + 2, by, 16, 6, COL.stoneHi);
  drawPixel(c, bx + 4, by + 4, 12, 4, COL.stone);
  drawPixel(c, bx + 6, by + 6, 8, 8, COL.portalCore);
}

type Particle = { x: number; y: number; vx: number; vy: number; life: number; hue: string; g?: number };

function computeHero(ms: number): {
  footX: number;
  footY: number;
  facing: 1 | -1;
  walk: number;
  jump: boolean;
  glow: number;
} {
  const g = GROUND_LINE;

  if (ms < 500) {
    return { footX: 24, footY: g, facing: 1, walk: 0, jump: false, glow: 0 };
  }
  if (ms < 2400) {
    const u = ease(clamp01((ms - 500) / 1900));
    return { footX: lerp(24, 52, u), footY: g, facing: 1, walk: (ms / 120) | 0, jump: false, glow: 0 };
  }
  if (ms < 3100) {
    const p = jumpArc(ms, 2400, 700, 52, 86, g, 108, 32);
    return { footX: p.x, footY: p.y, facing: 1, walk: 0, jump: true, glow: 0 };
  }
  if (ms < 4200) {
    const u = ease(clamp01((ms - 3100) / 1100));
    return {
      footX: lerp(86, 112, u),
      footY: 108,
      facing: 1,
      walk: (ms / 120) | 0,
      jump: false,
      glow: 0,
    };
  }
  if (ms < 5000) {
    const p = jumpArc(ms, 4200, 800, 112, 156, 108, 88, 30);
    return { footX: p.x, footY: p.y, facing: 1, walk: 0, jump: true, glow: 0 };
  }
  if (ms < 5900) {
    const u = ease(clamp01((ms - 5000) / 900));
    return {
      footX: lerp(156, 182, u),
      footY: 88,
      facing: 1,
      walk: (ms / 120) | 0,
      jump: false,
      glow: 0,
    };
  }
  if (ms < 6700) {
    const p = jumpArc(ms, 5900, 800, 182, 248, 88, 68, 28);
    return { footX: p.x, footY: p.y, facing: 1, walk: 0, jump: true, glow: 0 };
  }
  if (ms < 7800) {
    const u = ease(clamp01((ms - 6700) / 1100));
    return {
      footX: lerp(248, 268, u),
      footY: 68,
      facing: 1,
      walk: (ms / 120) | 0,
      jump: false,
      glow: 0,
    };
  }
  if (ms < 8800) {
    const u = ease(clamp01((ms - 7800) / 1000));
    return {
      footX: lerp(268, 252, u),
      footY: 68,
      facing: -1,
      walk: (ms / 120) | 0,
      jump: false,
      glow: ease(clamp01((ms - 7800) / 1000)) * 0.85,
    };
  }
  if (ms < 10300) {
    const u = ease(clamp01((ms - 8800) / 1500));
    return {
      footX: lerp(252, 266, u),
      footY: 68,
      facing: 1,
      walk: (ms / 120) | 0,
      jump: false,
      glow: 0.85,
    };
  }
  return { footX: 266, footY: 68, facing: 1, walk: 0, jump: false, glow: 1 };
}

function coinCountAt(ms: number): number {
  if (ms < 2680) return 0;
  if (ms < 3920) return 1;
  if (ms < 4680) return 2;
  if (ms < 5480) return 3;
  if (ms < 6320) return 4;
  if (ms < 7200) return 5;
  if (ms < 8000) return 6;
  return 8;
}

function drawLevelCompletedArcade(c: CanvasRenderingContext2D, ms: number) {
  const t = ms - T_LEVEL_TEXT;
  const pop = ease(clamp01(t / 400));
  const pulse = 1 + Math.sin(ms * 0.012) * 0.04;
  c.save();
  c.translate(W / 2, H / 2 - 6);
  c.scale(pop * pulse, pop * pulse);
  c.font = "bold 13px monospace";
  c.textAlign = "center";
  c.textBaseline = "middle";
  const txt = LEVEL_TITLE;
  for (let i = 4; i >= 1; i--) {
    c.fillStyle = `rgba(0,0,0,${0.45 + i * 0.06})`;
    c.fillText(txt, i, i);
  }
  c.lineWidth = 3;
  c.strokeStyle = "#1a0f05";
  c.strokeText(txt, 0, 0);
  const g = c.createLinearGradient(-80, -10, 80, 10);
  g.addColorStop(0, "#ffe566");
  g.addColorStop(0.5, "#fff8dc");
  g.addColorStop(1, "#ffb300");
  c.fillStyle = g;
  c.fillText(txt, 0, 0);
  c.restore();
}

export function PlatformIntro({
  onDone,
  onExitStart,
}: {
  onDone: () => void;
  onExitStart?: () => void;
}) {
  const { t } = useLocale();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);
  const firedRef = useRef<Set<string>>(new Set());
  const particlesRef = useRef<Particle[]>([]);
  const lastCoinCountRef = useRef(-1);
  const prevJumpRef = useRef(false);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onExitStart?.();
    fadeOutPlatformAudio(1.35);
    setExiting(true);
    window.setTimeout(onDone, 2480);
  }, [onDone, onExitStart]);

  useEffect(() => {
    disposePlatformAudio();
    resumePlatformAudio();
    startIntroAmbientMusic();
    return () => {
      stopIntroAmbientMusic();
      disposePlatformAudio();
    };
  }, []);

  useEffect(() => {
    resumePlatformAudio();
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const milestones: [string, number, () => void][] = [
      ["j1", 2400, playJumpSound],
      ["c1", 2680, playCoinSound],
      ["j2", 4200, playJumpSound],
      ["b1", 3920, playBumpSound],
      ["c2", 3950, playCoinSound],
      ["c3", 4680, playCoinSound],
      ["c4", 5480, playCoinSound],
      ["j3", 5900, playJumpSound],
      ["c5", 6320, playCoinSound],
      ["b2", 7200, playBumpSound],
      ["pu", 7800, playPowerUpSound],
      ["lc", T_LEVEL_TEXT, playLevelCompleteSound],
    ];

    const loop = (now: number) => {
      if (doneRef.current) return;
      if (startRef.current === null) startRef.current = now;
      const ms = now - startRef.current;

      if (ms >= T_FINISH) {
        finish();
        return;
      }

      for (const [id, at, fn] of milestones) {
        if (ms >= at && !firedRef.current.has(id)) {
          firedRef.current.add(id);
          fn();
        }
      }

      const hero = computeHero(ms);
      if (hero.jump && !prevJumpRef.current) {
        for (let i = 0; i < 10; i++) {
          particlesRef.current.push({
            x: hero.footX + (Math.random() - 0.5) * 6,
            y: hero.footY,
            vx: (Math.random() - 0.5) * 3.2,
            vy: -Math.random() * 1.8 - 0.3,
            life: 0.9,
            hue: Math.random() > 0.5 ? COL.dust : COL.dust2,
            g: 0.22,
          });
        }
      }
      prevJumpRef.current = hero.jump;

      const cc = coinCountAt(ms);
      if (cc > lastCoinCountRef.current) {
        lastCoinCountRef.current = cc;
        const hx = hero.footX;
        const hy = hero.footY - 20;
        for (let i = 0; i < 8; i++) {
          particlesRef.current.push({
            x: hx,
            y: hy,
            vx: (Math.random() - 0.5) * 2.8,
            vy: -Math.random() * 2.8 - 0.6,
            life: 1,
            hue: Math.random() > 0.4 ? COL.coin : COL.coinGlint,
            g: 0.1,
          });
        }
      }

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = wrap.getBoundingClientRect();
      const rw = Math.max(0, rect.width);
      const rh = Math.max(0, rect.height);
      /** Escala inteira em telas amplas; proporcional em telas estreitas (evita corte horizontal). */
      const fit = rw > 8 && rh > 8 ? Math.min(rw / W, rh / H) : 1;
      const scale =
        fit >= 1
          ? Math.min(5, Math.max(1, Math.floor(fit)))
          : Math.min(1, Math.max(0.45, fit));
      const dispW = W * scale;
      const dispH = H * scale;
      if (canvas.width !== dispW * dpr || canvas.height !== dispH * dpr) {
        canvas.width = dispW * dpr;
        canvas.height = dispH * dpr;
        canvas.style.width = `${dispW}px`;
        canvas.style.height = `${dispH}px`;
      }
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      ctx.imageSmoothingEnabled = false;

      const bump1 = ms > 3920 && ms < 4040 ? (ms - 3920) / 120 : 0;
      const bump1Amt = bump1 > 0 && bump1 < 1 ? Math.sin(bump1 * Math.PI) : 0;
      const bump2 = ms > 7200 && ms < 7320 ? (ms - 7200) / 120 : 0;
      const bump2Amt = bump2 > 0 && bump2 < 1 ? Math.sin(bump2 * Math.PI) : 0;
      const techFlash = ms > 7200 && ms < 7600 ? ((ms - 7200) / 400) % 1 : 0;
      const showTitle = ms >= T_LEVEL_TEXT;
      const portalT = ms > T_VIGNETTE ? clamp01((ms - T_VIGNETTE) / (T_FINISH - T_VIGNETTE)) : 0;

      const gsky = ctx.createLinearGradient(0, 0, 0, H);
      gsky.addColorStop(0, COL.skyT);
      gsky.addColorStop(1, COL.skyB);
      ctx.fillStyle = gsky;
      ctx.fillRect(0, 0, W, H);

      if (ms > 400) {
        const cloudA = ease(clamp01((ms - 400) / 600));
        ctx.globalAlpha = cloudA;
        drawPixel(ctx, 200, 32, 30, 10, COL.cloudSh);
        drawPixel(ctx, 198, 30, 34, 14, COL.cloud);
        drawPixel(ctx, 36, 48, 24, 8, COL.cloudSh);
        drawPixel(ctx, 34, 46, 28, 12, COL.cloud);
        ctx.globalAlpha = 1;
      }

      drawPixel(ctx, 0, 136, W, 12, COL.grassDark);
      for (let gx = 0; gx < W; gx += 8) {
        drawPixel(ctx, gx, 134, 4, 14, (gx / 8) % 2 === 0 ? COL.grass : COL.grassDark);
      }
      drawPixel(ctx, 0, 132, W, 4, COL.grassHi);
      drawPixel(ctx, 0, GROUND_LINE, W, H - GROUND_LINE, COL.dirt);
      for (let x = 0; x < W; x += 14) {
        drawPixel(ctx, x, GROUND_LINE + 6, 2, 10, COL.dirtLine);
      }

      drawBrickPlatform(ctx, 64, 98, 56, 10);
      drawBrickPlatform(ctx, 140, 78, 64, 10);
      drawBrickPlatform(ctx, 228, 58, 72, 10);

      drawQuestionBlock(ctx, 98, 90, bump1Amt);
      if (ms > 2600 && ms < 3900) {
        drawCoin(ctx, 108, 74, ms * 0.012, 0, ms);
      }
      if (ms > 4500 && ms < 5800) {
        drawCoin(ctx, 168, 68, ms * 0.015, 0, ms);
      }

      drawBonusBrick(ctx, 196, 44, bump2Amt, techFlash);

      drawStoneArch(ctx, 272, 56, ms * 0.009);

      const tw = ms * 0.004;
      if (ms > 600) {
        drawCoin(ctx, 28, 124, tw, 0, ms);
        drawCoin(ctx, 174, 36, tw + 1, 0, ms);
      }

      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g ?? 0.12;
        p.life -= 0.038;
        if (p.life <= 0) return false;
        ctx.globalAlpha = p.life;
        drawPixel(ctx, p.x, p.y, 2, 2, p.hue);
        ctx.globalAlpha = 1;
        return true;
      });

      drawHero(ctx, hero.footX, hero.footY, hero.facing, hero.walk, hero.glow);

      const coinsHud = coinCountAt(ms);
      ctx.fillStyle = COL.hudBg;
      ctx.fillRect(W - 52, 4, 48, 18);
      ctx.fillStyle = COL.hud;
      ctx.font = "10px monospace";
      ctx.textAlign = "right";
      ctx.fillText(`×${String(coinsHud).padStart(2, "0")}`, W - 8, 16);
      ctx.textAlign = "left";

      if (showTitle) {
        const titleBg = ease(clamp01((ms - T_LEVEL_TEXT) / 500));
        ctx.fillStyle = `rgba(0,0,0,${0.45 * titleBg})`;
        ctx.fillRect(0, 0, W, H);
        drawLevelCompletedArcade(ctx, ms);
      }

      if (portalT > 0) {
        const cx = hero.footX;
        const cy = hero.footY - 10;
        const rad = lerp(24, 240, ease(portalT));
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grd.addColorStop(0, "rgba(126,203,255,0.2)");
        grd.addColorStop(0.35, "rgba(40,80,40,0.35)");
        grd.addColorStop(1, "rgba(0,0,0,0.95)");
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [finish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-x-hidden bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 1.05, ease: [0.25, 0.1, 0.25, 1] }}
      aria-busy={!exiting}
      aria-label={t.platformIntro.aria}
    >
      <div
        ref={wrapRef}
        className="flex min-h-0 w-full min-w-0 max-h-[min(72vh,520px)] max-w-4xl flex-1 items-center justify-center px-3 sm:px-4"
      >
        <canvas
          ref={canvasRef}
          className="max-w-full shrink-0 rounded-md border-[3px] border-[#5c3d1e] shadow-[0_6px_0_#3d2810,0_12px_32px_rgba(0,0,0,0.45)]"
        />
      </div>
      <button
        type="button"
        onClick={finish}
        className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom,0px))] rounded border border-white/15 bg-black/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/55 transition hover:border-amber-400/40 hover:text-amber-100/90 sm:bottom-6"
      >
        {t.platformIntro.skip}
      </button>
    </motion.div>
  );
}
