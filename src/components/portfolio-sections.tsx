"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  LuBadgeCheck,
  LuBrain,
  LuBriefcase,
  LuBuilding2,
  LuCode,
  LuCpu,
  LuGithub,
  LuGraduationCap,
  LuLanguages,
  LuLinkedin,
  LuMail,
  LuScrollText,
  LuUserRound,
  LuExternalLink,
} from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";
import { useLocale } from "@/context/locale-context";
import { certificateUrlForKey, CONTENT_ASSETS } from "@/lib/content-assets";
import { SITE } from "@/lib/constants";
import type { GithubRepoEnriched } from "@/lib/github";
import { ClientProjectCard } from "@/components/client-project-card";
import { ClientProjectPlaceholderCard } from "@/components/client-project-placeholder-card";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/section-header";
import { clientProjects } from "@/lib/client-projects";
import type { SkillId } from "@/lib/skill-meta";
import { SkillIconGroup } from "@/lib/skill-meta";
import { BrandLogo } from "@/components/brand-logo";
import { CountryFlag } from "@/components/country-flag";

const CLIENT_PLACEHOLDER_SLOTS = 3;

/** Mesmo contrato dos ícones Lucide no grid de contato (className + strokeWidth ignorado). */
function ContactWhatsappIcon({
  className,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return <SiWhatsapp className={className} aria-hidden />;
}

const blockEase = [0.25, 0.1, 0.25, 1] as const;
const springView = { once: true as const, margin: "-80px" as const };

function stripUrlHost(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/i, "");
}

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.06 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function FadeBlock({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={springView}
      transition={{ duration: 0.6, ease: blockEase }}
    >
      {children}
    </motion.div>
  );
}

export function PortfolioSections({ repos }: { repos: GithubRepoEnriched[] }) {
  const { t, locale } = useLocale();
  const [profilePhotoFailed, setProfilePhotoFailed] = useState(false);

  return (
    <>
      <FadeBlock className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <section id="sobre" className="scroll-mt-36">
          <SectionHeader
            label={t.about.label}
            title={t.about.title}
            icon={<LuUserRound strokeWidth={2} aria-hidden />}
            description={
              <p className="text-sm text-zinc-600 dark:text-[#d1d5db]">{t.about.location}</p>
            }
          />

          <div className="grid gap-8 lg:grid-cols-[minmax(0,220px)_1fr] lg:gap-10 lg:items-start">
            <motion.div
              className="relative mx-auto aspect-[3/4] w-full max-w-[220px] overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-b from-zinc-900 to-black shadow-[inset_0_0_40px_rgba(79,70,229,0.08)] lg:mx-0 lg:max-w-none"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={springView}
              transition={{ duration: 0.5, ease: blockEase }}
            >
              {!profilePhotoFailed ? (
                <Image
                  src={CONTENT_ASSETS.profilePhoto}
                  alt={`${SITE.name} — ${t.about.photoHint}`}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 220px, 280px"
                  priority
                  onError={() => setProfilePhotoFailed(true)}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-indigo-500/80">
                    —
                  </span>
                  <span className="text-xs font-medium text-zinc-500">{t.about.photoHint}</span>
                </div>
              )}
            </motion.div>

            <div className="card-surface rounded-2xl border border-border p-6 dark:bg-card/35 md:p-8">
              <div className="border-b border-border/70 pb-8">
                <h3 className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-indigo-600 dark:text-indigo-300">
                  <LuScrollText className="h-6 w-6 shrink-0 text-indigo-600 dark:text-indigo-400 md:h-7 md:w-7" strokeWidth={2} aria-hidden />
                  {t.about.title}
                </h3>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted md:text-[15px] md:leading-[1.75]">
                  <p>{t.about.body1}</p>
                  <p>{t.about.body2}</p>
                  <p>{t.about.body3}</p>
                  <p>{t.about.body4}</p>
                </div>
              </div>

              <div id="sobre-habilidades" className="scroll-mt-36 border-b border-border/70 py-8">
                <h3 className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-indigo-600 dark:text-indigo-300">
                  <LuCpu className="h-6 w-6 shrink-0 text-indigo-600 dark:text-indigo-400 md:h-7 md:w-7" strokeWidth={2} aria-hidden />
                  {t.hardSkills.title}
                </h3>
                <motion.ul
                  className="mt-5 grid grid-cols-2 auto-rows-fr gap-2.5 sm:grid-cols-3 md:grid-cols-4"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={springView}
                >
                  {t.hardSkills.items.map((skill) => (
                    <motion.li
                      key={skill.id}
                      variants={staggerItem}
                      whileHover={{ y: -3, transition: { duration: 0.2 } }}
                      className="gamer-card-hover flex h-full min-h-0 flex-col gap-2 rounded-xl border border-border/90 bg-zinc-50/90 p-3 dark:bg-black/20"
                    >
                      <SkillIconGroup id={skill.id as SkillId} />
                      <span className="text-xs font-medium leading-snug text-foreground">
                        {skill.label}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              <div className="border-b border-border/70 py-8">
                <h3 className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-indigo-600 dark:text-indigo-300">
                  <LuBrain className="h-6 w-6 shrink-0 text-indigo-600 dark:text-indigo-400 md:h-7 md:w-7" strokeWidth={2} aria-hidden />
                  {t.softSkills.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.softSkills.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border/80 bg-zinc-100/90 px-3 py-1.5 text-xs text-foreground dark:bg-black/15 md:text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <h3 className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-indigo-600 dark:text-indigo-300">
                  <LuLanguages className="h-6 w-6 shrink-0 text-indigo-600 dark:text-indigo-400 md:h-7 md:w-7" strokeWidth={2} aria-hidden />
                  {t.languages.label}
                </h3>
                <ul className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3">
                  {(
                    [
                      { code: "br" as const, text: t.languages.pt },
                      { code: "us" as const, text: t.languages.en },
                      { code: "es" as const, text: t.languages.es },
                    ] as const
                  ).map(({ code, text }) => (
                    <li key={code} className="flex min-w-0 max-w-full items-center gap-3">
                      <CountryFlag
                        code={code}
                        className="h-7 w-[1.85rem] md:h-8 md:w-8"
                      />
                      <span className="min-w-0 text-sm leading-snug text-foreground md:text-[15px]">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </FadeBlock>

      <FadeBlock className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <section id="formacao" className="scroll-mt-36">
          <SectionHeader
            label={t.education.label}
            title={t.education.title}
            icon={<LuGraduationCap strokeWidth={2} aria-hidden />}
          />
          <div className="gamer-card-hover hud-corner-frame card-surface relative overflow-hidden rounded-2xl border border-border p-6 dark:bg-card/40 md:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-600/10 blur-3xl" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-indigo-400">
                  {t.education.xpLabel}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-heading md:text-2xl dark:text-foreground">
                  {t.education.progressTitle}
                </h3>
                <p className="mt-2 text-sm text-muted">{t.education.progressSubtitle}</p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/[0.08] px-3 py-1.5 dark:border-emerald-500/30 dark:bg-emerald-950/40">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-800 dark:text-emerald-300/95">
                    {t.education.xpBadge}
                  </span>
                </div>
              </div>
              <motion.div
                className="xp-rank-card-animate shrink-0 rounded-xl border border-indigo-500/40 bg-gradient-to-br from-indigo-100/90 to-white px-4 py-3 text-right shadow-md dark:from-indigo-950/90 dark:to-zinc-950/80 dark:shadow-[0_0_24px_-8px_rgba(79,70,229,0.35)]"
                initial={{ opacity: 0, scale: 0.92, y: 8 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.85, duration: 0.45, ease: blockEase }}
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-indigo-700/90 dark:text-indigo-300/85">
                  {t.education.xpRank}
                </p>
                <p className="font-display mt-1 text-3xl tabular-nums tracking-wide text-indigo-900 dark:text-indigo-100">
                  {t.education.progressPercent}
                  <span className="text-lg text-indigo-600 dark:text-indigo-400">%</span>
                </p>
              </motion.div>
            </div>
            <div className="relative mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {t.education.progressStart}
                </p>
                <p className="font-display mt-1 text-3xl tabular-nums text-foreground">
                  {t.education.progressYearStart}
                </p>
              </div>
              <div className="text-right sm:text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {t.education.progressEnd}
                </p>
                <p className="font-display mt-1 text-3xl tabular-nums text-foreground">
                  {t.education.progressYearEnd}
                </p>
              </div>
            </div>
            <div className="xp-bar-track relative mt-8 h-3.5 overflow-hidden rounded-full bg-zinc-200/90 ring-1 ring-indigo-400/35 dark:bg-zinc-950/90 dark:ring-indigo-500/30">
              <motion.div
                className="relative z-[1] h-full rounded-full bg-gradient-to-r from-indigo-800 via-indigo-500 to-blue-500 shadow-[0_0_22px_rgba(99,102,241,0.4)]"
                initial={{ width: 0 }}
                whileInView={{ width: `${t.education.progressPercent}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.55, ease: blockEase }}
              />
            </div>
            <div
              className="mt-5 flex justify-center gap-2.5"
              role="img"
              aria-label={t.education.xpSegmentsAria}
            >
              {Array.from({ length: 5 }, (_, i) => {
                const filled = Math.round((t.education.progressPercent / 100) * 5);
                const on = i < filled;
                return (
                  <span
                    key={i}
                    className={`h-2.5 w-2.5 rounded-sm border transition-colors ${
                      on
                        ? "border-indigo-500/60 bg-gradient-to-br from-indigo-500 to-blue-500 shadow-[0_0_10px_rgba(99,102,241,0.45)]"
                        : "border-zinc-300/80 bg-zinc-100/80 dark:border-zinc-700 dark:bg-zinc-900/80"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <ul className="mt-12 space-y-4">
            {t.education.items.map((ed, i) => (
              <motion.li
                key={`${ed.school}-${i}`}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.48, ease: blockEase }}
                whileHover={{ scale: 1.005 }}
                className="gamer-card-hover card-surface rounded-2xl border border-border p-5 dark:bg-card/35 md:p-6"
              >
                <div className="flex items-start gap-3">
                  {"logoDomain" in ed && ed.logoDomain ? (
                    <BrandLogo domain={ed.logoDomain} label={ed.school} size={40} className="shrink-0" />
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <p className="text-lg font-semibold text-foreground">{ed.school}</p>
                    <p className="mt-1 text-[15px] text-muted">{ed.course}</p>
                    <p className="mt-2 font-mono text-xs text-muted">{ed.period}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </section>
      </FadeBlock>

      <FadeBlock className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <section id="experiencia" className="scroll-mt-36">
          <SectionHeader
            label={t.experience.label}
            title={t.experience.title}
            icon={<LuBuilding2 strokeWidth={2} aria-hidden />}
          />
          <div className="relative space-y-12 border-l border-indigo-500/35 pl-8 dark:border-indigo-400/35 md:space-y-14 md:pl-10">
            {t.experience.jobs.map((job, i) => (
              <motion.article
                key={`${job.company}-${i}`}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5, ease: blockEase }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="relative"
              >
                <span className="absolute -left-[41px] top-[1.125rem] h-2.5 w-2.5 rounded-full border-2 border-indigo-500 bg-background shadow-[0_0_14px_rgba(99,102,241,0.85)] md:-left-[45px] dark:border-indigo-400" />
                <div className="flex items-start gap-3">
                  <BrandLogo domain={job.logoDomain} label={job.company} size={40} className="shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold leading-snug text-foreground md:text-xl">
                      {job.company}
                    </h3>
                    <p className="mt-1 text-[15px] text-indigo-500 dark:text-indigo-300">
                      {job.role}
                    </p>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {job.period} · {job.location}
                    </p>
                    {job.bullets.length > 0 && (
                      <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
                        {job.bullets.map((b) => (
                          <li key={b} className="flex gap-2.5">
                            <span className="text-indigo-500 dark:text-indigo-400">—</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </FadeBlock>

      <FadeBlock className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <section id="certificacoes" className="scroll-mt-36">
          <SectionHeader
            label={t.certifications.label}
            title={t.certifications.title}
            icon={<LuBadgeCheck strokeWidth={2} aria-hidden />}
          />
          <ul className="grid auto-rows-fr grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.certifications.items.map((c, i) => {
              const item = c as { title: string; url?: string; assetKey?: string };
              const custom = String(item.url ?? "").trim();
              const fromAsset = certificateUrlForKey(item.assetKey);
              const href =
                custom.length > 0
                  ? custom
                  : (fromAsset ?? SITE.placeholderCertPdf);
              return (
                <motion.li
                  key={c.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.45, ease: blockEase }}
                  whileHover={{ scale: 1.008 }}
                  className="gamer-card-hover card-surface flex h-full min-h-[4.5rem] items-center gap-3 rounded-xl border border-border p-4 dark:bg-card/40 sm:gap-4 md:p-5"
                >
                  <p className="min-w-0 flex-1 text-sm font-medium leading-relaxed text-heading dark:text-foreground">
                    {c.title}
                  </p>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.certifications.openCertificateAria.replace("{title}", c.title)}
                    className="group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/45 bg-indigo-500/[0.08] text-indigo-700 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-400/70 hover:bg-indigo-500/[0.18] hover:text-indigo-600 hover:shadow-[0_0_22px_rgba(99,102,241,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-indigo-500/40 dark:bg-indigo-500/[0.1] dark:text-indigo-200 dark:hover:bg-indigo-500/[0.22] dark:hover:text-indigo-100"
                  >
                    <LuExternalLink
                      className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={2}
                      aria-hidden
                    />
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </section>
      </FadeBlock>

      <FadeBlock className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <section id="projetos" className="scroll-mt-36">
          <SectionHeader
            label={t.projects.label}
            title={t.projects.title}
            icon={<LuCode strokeWidth={2} aria-hidden />}
            description={t.projects.sectionIntro}
          />
          {repos.length === 0 ? (
            <p className="text-muted">{t.projects.empty}</p>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
              {repos.map((repo, i) => (
                <ProjectCard
                  key={repo.id}
                  repo={repo}
                  index={i}
                  techLabel={t.projects.tech}
                />
              ))}
            </ul>
          )}
          <div className="mt-12">
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-neon inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3"
            >
              {t.projects.viewGithub} →
            </a>
          </div>
        </section>
      </FadeBlock>

      <FadeBlock className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <section id="projetos-clientes" className="scroll-mt-36">
          <SectionHeader
            label={t.clientProjects.label}
            title={t.clientProjects.title}
            icon={<LuBriefcase strokeWidth={2} aria-hidden />}
            description={t.clientProjects.sectionIntro}
          />
          <ul className="grid gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
            {clientProjects.map((project, i) => (
              <ClientProjectCard
                key={`${project.title.pt}-${i}`}
                project={project}
                index={i}
                techLabel={t.projects.tech}
                locale={locale}
              />
            ))}
            {Array.from({
              length: Math.max(0, CLIENT_PLACEHOLDER_SLOTS - clientProjects.length),
            }).map((_, i) => (
              <ClientProjectPlaceholderCard
                key={`client-placeholder-${i}`}
                index={clientProjects.length + i}
                title={t.clientProjects.placeholderTitle}
                description={t.clientProjects.placeholderDesc}
                techLabel={t.projects.tech}
              />
            ))}
          </ul>
        </section>
      </FadeBlock>

      <FadeBlock className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <section id="contato" className="scroll-mt-36">
          <SectionHeader
            label={t.contact.label}
            title={t.contact.title}
            icon={<LuMail strokeWidth={2} aria-hidden />}
          />
          <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {(
              [
                {
                  key: "email",
                  href: `mailto:${SITE.email}`,
                  external: false,
                  Icon: LuMail,
                  name: t.contact.email,
                  detail: SITE.email,
                },
                {
                  key: "linkedin",
                  href: SITE.linkedin,
                  external: true,
                  Icon: LuLinkedin,
                  name: t.contact.linkedin,
                  detail: stripUrlHost(SITE.linkedin),
                },
                {
                  key: "phone",
                  href: SITE.phoneWhatsApp,
                  external: true,
                  Icon: ContactWhatsappIcon,
                  name: t.contact.phone,
                  detail: SITE.phoneDisplay,
                },
                {
                  key: "github",
                  href: SITE.github,
                  external: true,
                  Icon: LuGithub,
                  name: t.contact.github,
                  detail: stripUrlHost(SITE.github),
                },
              ] as const
            ).map(({ key, href, external, Icon, name, detail }, i) => (
              <motion.li
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={springView}
                transition={{ delay: i * 0.07, duration: 0.5, ease: blockEase }}
                className="min-w-0 list-none"
              >
                <motion.a
                  href={href}
                  {...(external
                    ? { target: "_blank" as const, rel: "noopener noreferrer" }
                    : {})}
                  whileHover={{ y: -6, transition: { duration: 0.22, ease: blockEase } }}
                  whileTap={{ scale: 0.985 }}
                  className="group relative flex h-full min-h-[8.5rem] flex-col gap-4 overflow-hidden rounded-2xl border border-indigo-500/22 bg-gradient-to-br from-zinc-50/95 via-white to-zinc-100/90 p-5 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.35)] transition-[border-color,box-shadow] duration-300 hover:border-indigo-400/40 hover:shadow-[0_20px_48px_-20px_rgba(79,70,229,0.22)] dark:from-zinc-900/90 dark:via-zinc-950/95 dark:to-black/80 dark:shadow-[0_20px_56px_-28px_rgba(0,0,0,0.75)] dark:hover:border-indigo-500/35 dark:hover:shadow-[0_24px_56px_-22px_rgba(79,70,229,0.18)] md:min-h-0 md:p-6"
                >
                  <span className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-indigo-500/[0.07] blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-indigo-400/[0.08]" />
                  <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-indigo-500/35 bg-indigo-500/[0.1] text-indigo-700 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-indigo-400/55 group-hover:bg-indigo-500/[0.18] group-hover:shadow-[0_0_28px_rgba(99,102,241,0.28)] dark:text-indigo-200">
                    <Icon className="h-6 w-6" strokeWidth={2} aria-hidden />
                  </span>
                  <div className="relative min-w-0 flex-1">
                    <p className="font-display text-xl font-normal uppercase tracking-[0.04em] text-heading dark:text-foreground">
                      {name}
                    </p>
                    <p className="mt-2 break-words text-sm leading-relaxed text-muted md:text-[15px]">
                      {detail}
                    </p>
                  </div>
                </motion.a>
              </motion.li>
            ))}
          </ul>
        </section>
      </FadeBlock>

      <footer className="border-t border-indigo-500/12 py-14 text-center">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {SITE.name}. {t.footer.rights}
        </p>
      </footer>
    </>
  );
}
