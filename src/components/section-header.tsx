"use client";

import type { ReactNode } from "react";

/** Classes padrão para ícones ao lado do título (Lucide / react-icons). */
export const SECTION_TITLE_ICON_CLASS =
  "h-7 w-7 shrink-0 text-indigo-600 dark:text-indigo-400 md:h-8 md:w-8 [&_svg]:h-7 [&_svg]:w-7 md:[&_svg]:h-8 md:[&_svg]:w-8";

type SectionHeaderProps = {
  label: string;
  title: string;
  description?: ReactNode;
  className?: string;
  /** Ícone renderizado ao lado do &lt;h2&gt; (flex + alinhamento central). */
  icon?: ReactNode;
};

/**
 * Hierarquia em duas linhas: [rótulo] · linha seguinte flex items-center gap-3 (ícone + título).
 */
export function SectionHeader({
  label,
  title,
  description,
  className = "",
  icon,
}: SectionHeaderProps) {
  return (
    <header className={`relative mb-12 border-l-2 border-transparent pl-5 md:mb-16 md:pl-6 ${className}`}>
      <div
        className="absolute bottom-0 left-0 top-0 w-0.5 bg-gradient-to-b from-indigo-600 via-indigo-500 to-blue-500 opacity-95 shadow-[0_0_14px_rgba(99,102,241,0.45)]"
        aria-hidden
      />
      <div className="flex min-w-0 flex-col gap-2 md:gap-2.5">
        <p className="hud-section-label font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-indigo-600 dark:text-indigo-300 md:text-xs">
          [ {label} ]
        </p>
        <div className="flex min-w-0 items-start gap-3 md:gap-3.5">
          {icon ? (
            <span
              className={`mt-[0.35em] flex shrink-0 items-center justify-center md:mt-[0.4em] ${SECTION_TITLE_ICON_CLASS}`}
              aria-hidden
            >
              {icon}
            </span>
          ) : null}
          <h2 className="min-w-0 flex-1 font-display text-4xl font-normal uppercase leading-[1.02] tracking-[0.02em] text-heading md:text-5xl md:leading-[1.02] lg:text-[3.25rem] lg:leading-[1.05]">
            {title}
          </h2>
        </div>
      </div>
      {description ? (
        <div className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:mt-5 md:text-[15px]">
          {description}
        </div>
      ) : null}
    </header>
  );
}
