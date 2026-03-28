"use client";

import { motion } from "framer-motion";

type ClientProjectPlaceholderCardProps = {
  index: number;
  title: string;
  description: string;
  techLabel: string;
};

/** Card alinhado ao `ProjectCard` (projetos GitHub), sem link — espaço para conteúdo futuro. */
export function ClientProjectPlaceholderCard({
  index,
  title,
  description,
  techLabel,
}: ClientProjectPlaceholderCardProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        delay: index * 0.05,
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="gamer-card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white/95 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-500/45 dark:bg-card/60 dark:hover:border-indigo-400/45 dark:hover:shadow-[0_0_32px_rgba(79,70,229,0.14)]">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/20">
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent-dim/30 via-card to-background">
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              —
            </span>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-80" />
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">
            {title}
          </h3>
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted md:text-[15px]">
            {description}
          </p>

          <div className="mt-5 border-t border-border/80 pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {techLabel}
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              <li className="text-xs text-muted">—</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.li>
  );
}
