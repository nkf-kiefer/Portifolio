"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PlatformIntro } from "@/components/platform-intro";
import { PortfolioSections } from "@/components/portfolio-sections";
import { SiteHeader } from "@/components/site-header";
import { SiteHero } from "@/components/site-hero";
import { StarBackground } from "@/components/star-background";
import type { GithubRepoEnriched } from "@/lib/github";

export function PortfolioShell({ repos }: { repos: GithubRepoEnriched[] }) {
  const [introComplete, setIntroComplete] = useState(false);
  const [starReveal, setStarReveal] = useState(0);
  const revealRafRef = useRef(0);

  /** Cliente montado (SSR-safe) — intro a cada F5, sem localStorage. */
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const runStarReveal = useCallback(() => {
    const start = performance.now();
    const dur = 2200;
    const tick = (now: number) => {
      const u = Math.min(1, (now - start) / dur);
      const eased = 1 - (1 - u) ** 3;
      setStarReveal(eased);
      if (u < 1) revealRafRef.current = requestAnimationFrame(tick);
    };
    revealRafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => cancelAnimationFrame(revealRafRef.current);
  }, []);

  const handleExitStart = useCallback(() => {
    runStarReveal();
  }, [runStarReveal]);

  const handleIntroDone = useCallback(() => {
    setStarReveal(1);
    setIntroComplete(true);
  }, []);

  const showIntro = mounted && !introComplete;

  return (
    <>
      <StarBackground reveal={starReveal} active />
      {!mounted && (
        <div
          className="fixed inset-0 z-[100] bg-black"
          aria-hidden
        />
      )}
      {showIntro && <PlatformIntro onDone={handleIntroDone} onExitStart={handleExitStart} />}
      <div className="relative z-10 flex min-h-full flex-col bg-transparent">
        <div className="pointer-events-none fixed inset-0 z-[5] scanlines opacity-[0.1]" />
        <SiteHeader />
        <main className="min-w-0 flex-1 overflow-x-clip">
          <SiteHero />
          <PortfolioSections repos={repos} />
        </main>
      </div>
    </>
  );
}
