"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import {
  LuBadgeCheck,
  LuBuilding2,
  LuCode,
  LuGraduationCap,
  LuMail,
  LuUserRound,
} from "react-icons/lu";
import { MdDownload } from "react-icons/md";
import { LangFlag } from "@/components/lang-flag";
import { useLocale } from "@/context/locale-context";
import { resumeDownloadForLocale } from "@/lib/content-assets";
import { SITE } from "@/lib/constants";

const navSections = [
  { id: "sobre", key: "about" as const, Icon: LuUserRound },
  { id: "formacao", key: "education" as const, Icon: LuGraduationCap },
  { id: "experiencia", key: "experience" as const, Icon: LuBuilding2 },
  { id: "certificacoes", key: "certifications" as const, Icon: LuBadgeCheck },
  { id: "projetos", key: "projects" as const, Icon: LuCode },
  { id: "contato", key: "contact" as const, Icon: LuMail },
] as const;

const headerControlClass =
  "inline-flex h-11 min-h-[44px] items-center justify-center rounded-xl border text-sm font-medium transition-colors";

function HeaderNavLink({
  href,
  children,
  Icon,
}: {
  href: string;
  children: ReactNode;
  Icon: (typeof navSections)[number]["Icon"];
}) {
  return (
    <a
      href={href}
      className="nav-header-link group relative inline-flex items-center gap-1.5 whitespace-nowrap px-2 py-2 text-[12px] font-medium text-[#d1d5db] transition-colors duration-300 hover:text-[#f5f5f5] lg:gap-0 lg:px-2.5 lg:text-[13px]"
    >
      <Icon
        className="h-4 w-4 shrink-0 text-indigo-400 opacity-90 lg:hidden"
        strokeWidth={2}
        aria-hidden
      />
      <span className="relative z-10">{children}</span>
      <span
        className="absolute inset-x-1.5 bottom-1 h-[2px] origin-center scale-x-0 rounded-full bg-gradient-to-r from-transparent via-indigo-400 to-blue-500 shadow-[0_0_14px_rgba(99,102,241,0.45)] transition-transform duration-300 ease-out group-hover:scale-x-100"
        aria-hidden
      />
    </a>
  );
}

function HeaderTools({
  includeResume,
  resumeClassName,
  menu,
  locale,
  setLocale,
  t,
}: {
  includeResume: boolean;
  resumeClassName: string;
  menu?: { open: boolean; onToggle: () => void };
  locale: "pt" | "en";
  setLocale: (l: "pt" | "en") => void;
  t: { nav: { resume: string } };
}) {
  const resume = resumeDownloadForLocale(locale);
  return (
    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
      {includeResume ? (
        <motion.a
          href={resume.href}
          download={resume.download}
          className={resumeClassName}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>{t.nav.resume}</span>
          <MdDownload className="ml-1.5 h-4 w-4 shrink-0" aria-hidden />
        </motion.a>
      ) : null}

      <div
        className={`${headerControlClass} gap-0 overflow-hidden border-indigo-400/35 bg-zinc-900/80 p-0`}
        role="group"
        aria-label="Language"
      >
        <button
          type="button"
          onClick={() => setLocale("pt")}
          className={`flex h-full min-h-[44px] flex-1 items-center justify-center gap-2 px-2.5 font-mono text-[11px] font-semibold sm:px-3 ${
            locale === "pt"
              ? "bg-indigo-500 text-white"
              : "text-[#d1d5db] hover:bg-indigo-500/15 hover:text-[#f5f5f5]"
          }`}
          aria-pressed={locale === "pt"}
        >
          <LangFlag locale="pt" />
          <span>PT</span>
        </button>
        <span className="h-6 w-px shrink-0 bg-indigo-500/40" aria-hidden />
        <button
          type="button"
          onClick={() => setLocale("en")}
          className={`flex h-full min-h-[44px] flex-1 items-center justify-center gap-2 px-2.5 font-mono text-[11px] font-semibold sm:px-3 ${
            locale === "en"
              ? "bg-indigo-500 text-white"
              : "text-[#d1d5db] hover:bg-indigo-500/15 hover:text-[#f5f5f5]"
          }`}
          aria-pressed={locale === "en"}
        >
          <LangFlag locale="en" />
          <span>EN</span>
        </button>
      </div>

      {menu ? (
        <button
          type="button"
          className={`${headerControlClass} aspect-square min-w-[44px] border-indigo-400/30 bg-zinc-900/80 px-0 text-[#e5e5e5]`}
          onClick={menu.onToggle}
          aria-expanded={menu.open}
          aria-label="Menu"
        >
          <span className="text-lg leading-none">{menu.open ? "×" : "≡"}</span>
        </button>
      ) : null}
    </div>
  );
}

export function SiteHeader() {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const resume = resumeDownloadForLocale(locale);

  const resumeDesktopClass = `${headerControlClass} icon-glow gap-2 border-indigo-400/45 bg-indigo-500/[0.14] px-3.5 text-[#e0e7ff]`;

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, delay: 0.05, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="header-bar mx-auto max-w-6xl overflow-hidden rounded-2xl border border-indigo-400/25 bg-zinc-950/92 shadow-[0_0_40px_-14px_rgba(49,46,129,0.5)] backdrop-blur-xl">
        <div className="px-3 py-2.5 sm:px-4 sm:py-3 lg:hidden">
          <div className="flex min-w-0 items-start justify-between gap-3">
            <Link
              href="#inicio"
              className="min-w-0 flex-1 pr-1 transition-opacity hover:opacity-95"
            >
              <span className="block truncate text-sm font-semibold tracking-tight text-[#f5f5f5]">
                {SITE.name}
              </span>
              <span className="mt-0.5 block truncate text-[11px] font-normal leading-snug text-indigo-300">
                {t.header.roleLine}
              </span>
            </Link>
            <HeaderTools
              includeResume={false}
              resumeClassName=""
              menu={{ open, onToggle: () => setOpen((o) => !o) }}
              locale={locale}
              setLocale={setLocale}
              t={t}
            />
          </div>
        </div>

        <div className="hidden items-center gap-4 px-5 py-3 lg:grid lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)_auto]">
          <Link
            href="#inicio"
            className="min-w-0 justify-self-start py-0.5 transition-opacity hover:opacity-95"
          >
            <span className="block truncate text-sm font-semibold tracking-tight text-[#f5f5f5]">
              {SITE.name}
            </span>
            <span className="mt-0.5 block truncate text-[11px] font-normal leading-snug text-indigo-300">
              {t.header.roleLine}
            </span>
          </Link>

          <nav
            className="flex flex-wrap items-center justify-center gap-x-1 justify-self-center lg:gap-x-0.5"
            aria-label="Principal"
          >
            {navSections.map(({ id, key, Icon }) => (
              <HeaderNavLink key={id} href={`#${id}`} Icon={Icon}>
                {t.nav[key]}
              </HeaderNavLink>
            ))}
          </nav>

          <HeaderTools
            includeResume
            resumeClassName={resumeDesktopClass}
            locale={locale}
            setLocale={setLocale}
            t={t}
          />
        </div>

        {open && (
          <motion.div
            className="border-t border-indigo-500/20 bg-zinc-950/95 px-3 py-3 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
          >
            <nav className="flex flex-col gap-0.5" aria-label="Menu mobile">
              {navSections.map(({ id, key, Icon }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#d1d5db] transition hover:bg-indigo-500/15 hover:text-[#f5f5f5]"
                  onClick={() => setOpen(false)}
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-indigo-400"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span>{t.nav[key]}</span>
                </a>
              ))}
              <a
                href={resume.href}
                download={resume.download}
                className="mt-2 flex h-11 items-center justify-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-3 text-sm font-medium text-[#e0e7ff]"
                onClick={() => setOpen(false)}
              >
                {t.nav.resume}
                <MdDownload className="h-4 w-4" aria-hidden />
              </a>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
