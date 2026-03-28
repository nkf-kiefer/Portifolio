"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { RepoLangIcon } from "@/lib/skill-meta";
import type { GithubRepoEnriched } from "@/lib/github";

type ProjectCardProps = {
  repo: GithubRepoEnriched;
  index: number;
  techLabel: string;
};

export function ProjectCard({ repo, index, techLabel }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const title = repo.name.replace(/_/g, " ");
  const hasPreview = repo.previewUrl.length > 0;

  return (
    <motion.li
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="gamer-card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white/95 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-500/45 dark:bg-card/60 dark:hover:border-indigo-400/45 dark:hover:shadow-[0_0_32px_rgba(79,70,229,0.14)]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/20">
          {hasPreview && !imgFailed ? (
            <Image
              src={repo.previewUrl}
              alt=""
              fill
              className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              unoptimized
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent-dim/30 via-card to-background">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                —
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-80" />
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <h3 className="text-lg font-semibold tracking-tight text-foreground transition group-hover:text-indigo-800 dark:group-hover:text-indigo-200 md:text-xl">
            {title}
          </h3>
          {repo.description ? (
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted md:text-[15px]">
              {repo.description}
            </p>
          ) : (
            <p className="mt-2 flex-1 text-sm italic text-muted/70">
              GitHub
            </p>
          )}

          <div className="mt-5 border-t border-border/80 pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {techLabel}
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {repo.languages.length > 0 ? (
                repo.languages.map((lang) => (
                  <li
                    key={lang}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border/90 bg-background/50 px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    <RepoLangIcon name={lang} />
                    <span>{lang}</span>
                  </li>
                ))
              ) : (
                <li className="text-xs text-muted">—</li>
              )}
            </ul>
          </div>
        </div>
      </a>
    </motion.li>
  );
}
