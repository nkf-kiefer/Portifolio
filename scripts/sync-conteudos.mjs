/**
 * Copia conteudos → public/conteudos (arquivos servidos pelo Next em /conteudos/...).
 * Uso: npm run sync:conteudos
 *
 * Origem (primeira que existir):
 *   1) ../conteudos  — monorepo (ex.: Portifolio/conteudos)
 *   2) ./conteudos   — pasta junto ao app (útil se o deploy na Vercel usa só natalia-portfolio)
 *
 * Se nenhuma existir, não altera public/conteudos (mantém o que já está versionado).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.join(__dirname, "..");
const dest = path.join(appRoot, "public", "conteudos");

const candidates = [
  path.join(appRoot, "..", "conteudos"),
  path.join(appRoot, "conteudos"),
];

const source = candidates.find((p) => fs.existsSync(p));

if (!source) {
  console.warn(
    "[sync-conteudos] Nenhuma pasta de origem encontrada. Tentativas:",
    candidates.join(" | "),
    "— mantendo public/conteudos como está.",
  );
  process.exit(0);
}

fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.cpSync(source, dest, { recursive: true });
console.log("[sync-conteudos]", source, "→", dest);

/** Currículo em inglês (ou extras): pasta ao lado de `public`, não sobrescrita pelo nome da origem principal. */
const resumeOverlay = path.join(appRoot, "conteudos", "resume");
if (fs.existsSync(resumeOverlay)) {
  const resumeDest = path.join(dest, "resume");
  fs.mkdirSync(resumeDest, { recursive: true });
  fs.cpSync(resumeOverlay, resumeDest, { recursive: true });
  console.log("[sync-conteudos] overlay resume:", resumeOverlay, "→", resumeDest);
}
