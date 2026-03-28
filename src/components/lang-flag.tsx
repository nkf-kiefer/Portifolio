"use client";

type Props = {
  locale: "pt" | "en";
  className?: string;
};

const SRC: Record<Props["locale"], string> = {
  pt: "https://flagcdn.com/w40/br.png",
  en: "https://flagcdn.com/w40/us.png",
};

/** Bandeira compacta para o seletor de idioma do header (PNG via flagcdn). */
export function LangFlag({ locale, className = "" }: Props) {
  return (
    <span
      className={`relative inline-block h-[15px] w-5 shrink-0 overflow-hidden rounded-sm ring-1 ring-black/12 ring-inset dark:ring-white/20 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SRC[locale]}
        alt=""
        width={20}
        height={15}
        className="h-full w-full object-cover"
        loading="eager"
        decoding="async"
      />
    </span>
  );
}
