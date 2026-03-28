"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { TbCode } from "react-icons/tb";
import type { ClientProjectEntry } from "@/lib/client-projects";
import { CLIENT_TECH_ICONS } from "@/lib/client-projects";
import type { Locale } from "@/lib/translations";

type ClientProjectCardProps = {
  project: ClientProjectEntry;
  index: number;
  techLabel: string;
  locale: Locale;
};

export function ClientProjectCard({
  project,
  index,
  techLabel,
  locale,
}: ClientProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const title = locale === "pt" ? project.title.pt : project.title.en;
  const description =
    locale === "pt" ? project.description.pt : project.description.en;
  const hasImage = Boolean(project.imageUrl?.trim());
  const href = project.url?.trim() ?? "";
  const isLink = href.length > 0;

  const shellClass =
    "gamer-card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white/95 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-500/45 dark:bg-card/60 dark:hover:border-indigo-400/40 dark:hover:shadow-[0_0_32px_rgba(99,102,241,0.12)]";

  const body = (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/20">
        {hasImage && !imgFailed ? (
          <Image
            src={project.imageUrl!}
            alt=""
            fill
            className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-indigo-950/80 via-card to-background px-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-indigo-400/90">
              client
            </span>
            <span className="text-center font-display text-lg uppercase tracking-wide text-foreground/90">
              {title.slice(0, 28)}
              {title.length > 28 ? "…" : ""}
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent opacity-90" />
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-lg font-semibold tracking-tight text-foreground transition group-hover:text-indigo-800 dark:group-hover:text-indigo-200 md:text-xl">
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
            {project.tech.length > 0 ? (
              project.tech.map((tech) => {
                const Icon = CLIENT_TECH_ICONS[tech] ?? TbCode;
                return (
                  <li
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border/90 bg-background/50 px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 opacity-90" aria-hidden />
                    <span>{tech}</span>
                  </li>
                );
              })
            ) : (
              <li className="text-xs text-muted">—</li>
            )}
          </ul>
        </div>
      </div>
    </>
  );

  return (
    <motion.li
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {isLink ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${shellClass} block h-full`}
        >
          {body}
        </a>
      ) : (
        <div className={shellClass}>{body}</div>
      )}
    </motion.li>
  );
}
