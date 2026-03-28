import type { IconType } from "react-icons";
import { SiDjango, SiPython } from "react-icons/si";
import { TbBrandAzure } from "react-icons/tb";

/** Projeto entregue para cliente ou terceiro — edite esta lista. */
export type ClientProjectEntry = {
  title: { pt: string; en: string };
  description: { pt: string; en: string };
  url: string;
  tech: string[];
  imageUrl?: string;
};

/** Ícones por rótulo de tecnologia (extensível). */
export const CLIENT_TECH_ICONS: Record<string, IconType> = {
  Python: SiPython,
  Django: SiDjango,
  "Power Automate": TbBrandAzure,
};

/**
 * Ex.: { title: { pt: "...", en: "..." }, description: {...}, url: "https://", tech: ["Python","Django"] }
 * Deixe [] até ter projetos para listar.
 */
export const clientProjects: ClientProjectEntry[] = [];
