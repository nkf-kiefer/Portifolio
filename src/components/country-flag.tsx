"use client";

export type CountryCode = "br" | "us" | "es";

const FLAG_SRC: Record<CountryCode, string> = {
  br: "https://flagcdn.com/w80/br.png",
  us: "https://flagcdn.com/w80/us.png",
  es: "https://flagcdn.com/w80/es.png",
};

type Props = {
  code: CountryCode;
  className?: string;
};

/**
 * Bandeira via flagcdn + &lt;img&gt; nativo — evita falhas do otimizador e renderização de emoji no Windows.
 */
export function CountryFlag({ code, className = "" }: Props) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/12 ring-inset dark:ring-white/20 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- CDN externo, sem otimização; confiável em produção */}
      <img
        src={FLAG_SRC[code]}
        alt=""
        width={80}
        height={60}
        className="h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}
