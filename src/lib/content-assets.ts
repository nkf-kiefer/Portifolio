/**
 * Arquivos em /conteudos/... vêm de public/conteudos (copiado por scripts/sync-conteudos.mjs).
 * Rode: npm run sync:conteudos (ou prebuild).
 *
 * PDFs extras na pasta (ex.: Certificado_Logic_Master) podem ser ligados a novos itens em translations.
 */

/** /conteudos/... com segmentos codificados (espaços, acentos). */
export function contentPublicUrl(...segments: string[]): string {
  return "/conteudos/" + segments.map((s) => encodeURIComponent(s)).join("/");
}

export const CONTENT_ASSETS = {
  profilePhoto: contentPublicUrl("foto_pessoal", "sem_pintar.png"),
  favicon: contentPublicUrl("foto_pessoal", "sem_pintar.png"),
} as const;

/**
 * Currículo por idioma (public/conteudos/...).
 * PT: curriculo/. EN: resume/ (ex.: Resume Natália Kiefer Ferreira - 2026.pdf).
 */
export function resumeDownloadForLocale(locale: "pt" | "en"): {
  href: string;
  download: string;
} {
  if (locale === "pt") {
    return {
      href: contentPublicUrl(
        "curriculo",
        "Currículo Natália Kiefer Ferreira - 2026.pdf",
      ),
      download: "curriculo_pt.pdf",
    };
  }
  return {
    href: contentPublicUrl(
      "resume",
      "Resume Natália Kiefer Ferreira - 2026.pdf",
    ),
    download: "resume_en.pdf",
  };
}

/** Chaves = assetKey em translations (pt e en). */
export type CertAssetKey =
  | "powerApps"
  | "djangoArch"
  | "figmaUi"
  | "djangoApi"
  | "powerAutomate"
  | "sql";

/**
 * PDFs em public/conteudos/Certificados/ (C maiúsculo).
 * Os itens “Django Master” no portfólio usam os PDFs mais próximos do tema na pasta:
 * arquitetura/modelagem → Python; APIs/integração → Integration_Master.
 */
export const CERTIFICATE_FILES: Record<CertAssetKey, string> = {
  powerApps: contentPublicUrl("Certificados", "PowerAPPS.pdf"),
  djangoArch: contentPublicUrl("Certificados", "Certificado Python.pdf"),
  figmaUi: contentPublicUrl(
    "Certificados",
    "Figma Design de interfaces do zero ao profissional 2025.pdf",
  ),
  djangoApi: contentPublicUrl("Certificados", "Integration_Master.pdf"),
  powerAutomate: contentPublicUrl("Certificados", "Power Automate.pdf"),
  sql: contentPublicUrl("Certificados", "Sql.pdf"),
};

export function certificateUrlForKey(key: string | undefined): string | undefined {
  if (!key || !(key in CERTIFICATE_FILES)) return undefined;
  return CERTIFICATE_FILES[key as CertAssetKey];
}

/**
 * Miniatura local para card de repositório.
 * Chaves: nome do repo em minúsculas, com "_" trocado por "-"
 * (ex.: BMI_Calculator → bmi-calculator), mais aliases (ex.: PetFlow → petflow).
 */
export const REPO_PREVIEW_IMAGES: Record<string, string> = {
  petflow: contentPublicUrl("foto_sistemas", "Pet_Flow.png"),
  "pet-flow": contentPublicUrl("foto_sistemas", "Pet_Flow.png"),
  "projeto-venda-de-carros": contentPublicUrl(
    "foto_sistemas",
    "Venda_de_Carros.png",
  ),
  "venda-de-carros": contentPublicUrl("foto_sistemas", "Venda_de_Carros.png"),
  "conversor-imagem-em-desenho": contentPublicUrl(
    "foto_sistemas",
    "Conversor_Desenho.png",
  ),
  "conversor-desenho": contentPublicUrl("foto_sistemas", "Conversor_Desenho.png"),
  "sistema-de-gerenciamento-de-estoque-sge": contentPublicUrl(
    "foto_sistemas",
    "SGE.png",
  ),
  sge: contentPublicUrl("foto_sistemas", "SGE.png"),
  "bmi-calculator": contentPublicUrl("foto_sistemas", "BMI_Calculator.png"),
  calculator: contentPublicUrl("foto_sistemas", "calculator.png"),
};

/** Repositórios sem miniatura (layout usa bloco placeholder alinhado aos demais cards). */
const REPOS_NO_CARD_PREVIEW = new Set(["autoprofit-calculator", "autoprofitcalculator"]);

export function repoUsesCardPreview(repoName: string): boolean {
  const hyphen = repoName.toLowerCase().replace(/_/g, "-");
  const compact = hyphen.replace(/-/g, "");
  return (
    !REPOS_NO_CARD_PREVIEW.has(hyphen) && !REPOS_NO_CARD_PREVIEW.has(compact)
  );
}

export function repoPreviewImagePath(repoName: string): string | undefined {
  const hyphen = repoName.toLowerCase().replace(/_/g, "-");
  const compact = hyphen.replace(/-/g, "");
  return (
    REPO_PREVIEW_IMAGES[hyphen] ??
    REPO_PREVIEW_IMAGES[compact] ??
    REPO_PREVIEW_IMAGES[repoName.toLowerCase()]
  );
}
