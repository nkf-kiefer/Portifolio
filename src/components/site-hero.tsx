"use client";

import { motion } from "framer-motion";
import { LuChevronDown, LuMouse } from "react-icons/lu";
import { useLocale } from "@/context/locale-context";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export function SiteHero() {
  const { t } = useLocale();

  /** Ordem alinhada à narrativa: formação → experiência → hard skills → certificações */
  const summaryRows = [
    {
      href: "#formacao",
      title: t.hero.summaryEducation,
      desc: t.hero.summaryEducationDesc,
    },
    {
      href: "#experiencia",
      title: t.hero.summaryExperience,
      desc: t.hero.summaryExperienceDesc,
    },
    {
      href: "#sobre-habilidades",
      title: t.hero.summarySkills,
      desc: t.hero.summarySkillsDesc,
    },
    {
      href: "#certificacoes",
      title: t.hero.summaryCerts,
      desc: t.hero.summaryCertsDesc,
    },
  ];

  return (
    <section
      id="inicio"
      className="relative flex min-h-[calc(100vh-3rem)] scroll-mt-36 flex-col justify-center px-5 pb-28 pt-28 sm:px-8 sm:pb-32 sm:pt-32 lg:min-h-[calc(100vh-4rem)] lg:px-10 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-indigo-400/10 blur-[130px] dark:bg-indigo-800/12" />
        <div className="absolute -right-32 bottom-1/3 h-80 w-80 rounded-full bg-blue-400/8 blur-[110px] dark:bg-blue-900/10" />
        <div className="noise absolute inset-0 opacity-[0.04] dark:opacity-[0.035]" />
      </div>

      <motion.div
        className="relative z-[1] mx-auto w-full max-w-3xl pb-16 sm:pb-20"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          variants={item}
          className="text-balance text-center text-3xl font-semibold leading-[1.15] tracking-tight text-zinc-900 dark:text-[#f5f5f5] sm:text-4xl sm:leading-[1.12] lg:text-[2.5rem] lg:leading-[1.1]"
        >
          {t.hero.titleAccent ? (
            <>
              {t.hero.title}{" "}
              <span className="text-gradient">{t.hero.titleAccent}</span>
            </>
          ) : (
            <span className="text-gradient">{t.hero.title}</span>
          )}
        </motion.h1>

        <motion.h2
          variants={item}
          className="mt-4 text-balance text-center text-lg font-semibold leading-snug tracking-tight text-zinc-800 dark:text-zinc-200 sm:mt-5 sm:text-xl md:text-2xl"
        >
          {t.hero.subtitleLead}
        </motion.h2>

        <motion.p
          variants={item}
          className="mx-auto mt-4 max-w-2xl text-pretty text-center text-sm leading-relaxed text-zinc-600 dark:text-[#d1d5db] sm:mt-5 sm:text-base"
        >
          {t.hero.subtitleBody}
        </motion.p>

        <motion.div
          variants={item}
          className="mx-auto mt-10 max-w-2xl rounded-2xl border border-indigo-200/55 bg-white/85 p-6 shadow-[var(--card-shadow)] backdrop-blur-sm dark:border-indigo-400/25 dark:bg-zinc-950/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-8"
        >
          <p className="text-center font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-indigo-700 dark:text-indigo-300">
            {t.hero.summaryCardTitle}
          </p>
          <ul className="mt-5 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 sm:gap-3">
            {summaryRows.map((row) => (
              <li key={row.href} className="min-h-0">
                <a
                  href={row.href}
                  className="group flex h-full min-h-[7.5rem] flex-col rounded-xl border border-zinc-200/90 bg-zinc-50/90 px-4 py-4 transition duration-300 hover:border-indigo-400/55 hover:bg-indigo-500/[0.06] dark:border-zinc-700/90 dark:bg-black/35 dark:hover:border-indigo-400/45 dark:hover:bg-indigo-500/[0.08] sm:min-h-[8rem] sm:px-4 sm:py-4"
                >
                  <span className="text-sm font-semibold text-zinc-900 transition group-hover:text-indigo-800 dark:text-[#f5f5f5] dark:group-hover:text-indigo-200">
                    {row.title}
                  </span>
                  <span className="mt-2 flex-1 text-xs leading-snug text-zinc-700 dark:text-[#d1d5db] group-hover:text-zinc-800 dark:group-hover:text-[#e5e7eb]">
                    {row.desc}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projetos"
            className="btn-neon inline-flex h-11 items-center justify-center rounded-full px-8 text-sm font-semibold text-white transition hover:brightness-110"
          >
            {t.hero.ctaProjects}
          </a>
          <a
            href="#contato"
            className="inline-flex h-11 items-center justify-center rounded-full border border-indigo-400/50 bg-white/70 px-8 text-sm font-medium text-zinc-900 transition hover:border-blue-400/55 hover:bg-indigo-500/[0.08] dark:border-indigo-400/45 dark:bg-transparent dark:text-[#f5f5f5]"
          >
            {t.hero.ctaContact}
          </a>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute bottom-6 left-0 right-0 z-10 flex justify-center sm:bottom-10">
        <a
          href="#sobre"
          className="pointer-events-auto flex flex-col items-center gap-1.5 text-zinc-500 transition hover:text-indigo-700 dark:text-[#d1d5db] dark:hover:text-indigo-300"
        >
          <LuMouse className="h-5 w-5" strokeWidth={1.6} aria-hidden />
          <LuChevronDown className="scroll-hint-animate h-5 w-5" strokeWidth={2.2} aria-hidden />
          <span className="font-mono text-[9px] uppercase tracking-[0.36em]">{t.hero.scroll}</span>
        </a>
      </div>
    </section>
  );
}
