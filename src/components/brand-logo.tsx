"use client";

import { useMemo, useState } from "react";
import { brandLogoImageCandidates } from "@/lib/brand-logo-urls";

type BrandLogoProps = {
  domain: string;
  label: string;
  size?: number;
  className?: string;
};

/**
 * Logos: primeiro arquivos em /public/logos (ex.: CREA-MG, IFMG), depois Clearbit → favicon → DDG.
 */
export function BrandLogo({
  domain,
  label,
  size = 44,
  className = "",
}: BrandLogoProps) {
  const urls = useMemo(
    () => brandLogoImageCandidates(domain.trim().toLowerCase()),
    [domain],
  );
  const [i, setI] = useState(0);
  const exhausted = urls.length === 0 || i >= urls.length;
  const src = exhausted ? null : urls[i];

  if (exhausted || !src) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-xl border border-indigo-400/35 bg-white font-display text-xs font-bold uppercase tracking-tight text-indigo-700 dark:border-indigo-500/40 dark:bg-zinc-900/90 dark:text-indigo-300 ${className}`}
        style={{ width: size, height: size }}
        aria-hidden
      >
        {label.slice(0, 2)}
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-xl border border-zinc-200/70 bg-white dark:border-white/12 dark:bg-zinc-950/40 ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={src}
        src={src}
        alt=""
        width={size}
        height={size}
        className="h-full w-full object-contain p-1.5"
        loading="lazy"
        decoding="async"
        onError={() => setI((x) => x + 1)}
      />
    </div>
  );
}
