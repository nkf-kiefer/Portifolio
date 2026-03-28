/**
 * Logos locais em /public/logos — sempre carregam na Vercel (sem hotlink/CDN bloqueado).
 * Depois: Clearbit → Google favicon → DuckDuckGo.
 */
const LOCAL_LOGO_BY_HOST: Record<string, string> = {
  "crea-mg.org.br": "/logos/crea-mg.svg",
  "crea.org.br": "/logos/crea-mg.svg",
  "ifmg.edu.br": "/logos/ifmg.svg",
  "www.ifmg.edu.br": "/logos/ifmg.svg",
  "formiga.ifmg.edu.br": "/logos/ifmg.svg",
};

export function brandLogoImageCandidates(rawDomain: string): string[] {
  let d0 = rawDomain.trim().toLowerCase();
  d0 = d0.replace(/^https?:\/\//, "").split("/")[0] ?? "";
  d0 = d0.replace(/^www\./, "");
  if (!d0) return [];

  const aliases: Record<string, string[]> = {
    "crea.org.br": ["crea-mg.org.br"],
    "ifmg.edu.br": ["formiga.ifmg.edu.br", "www.ifmg.edu.br"],
    "aiko.com.br": ["aiko.digital"],
  };

  const chain = [d0, ...(aliases[d0] ?? [])];
  const hosts = [...new Set(chain.map((h) => h.replace(/^www\./, "")))];

  const urls: string[] = [];
  const primaryLocal = LOCAL_LOGO_BY_HOST[d0];
  if (primaryLocal) urls.push(primaryLocal);
  for (const h of hosts) {
    const l = LOCAL_LOGO_BY_HOST[h];
    if (l && !urls.includes(l)) urls.push(l);
  }
  for (const h of hosts) {
    urls.push(`https://logo.clearbit.com/${h}`);
  }
  for (const h of hosts) {
    urls.push(
      `https://www.google.com/s2/favicons?domain=${encodeURIComponent(h)}&sz=128`,
    );
    urls.push(
      `https://www.google.com/s2/favicons?domain=${encodeURIComponent(`www.${h}`)}&sz=128`,
    );
  }
  for (const h of hosts) {
    urls.push(`https://icons.duckduckgo.com/ip3/${h}.ico`);
  }

  return [...new Set(urls)];
}
