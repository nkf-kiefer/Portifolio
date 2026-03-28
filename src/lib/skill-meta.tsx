import type { IconType } from "react-icons";
import {
  SiCss,
  SiDjango,
  SiDocker,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSwagger,
  SiTypescript,
  SiVuedotjs,
  SiZendesk,
} from "react-icons/si";
import { TbBrandAzure, TbBrandOffice, TbDatabase, TbPlugConnected } from "react-icons/tb";

export const SKILL_IDS = [
  "python",
  "django",
  "sql",
  "html_css",
  "git_github",
  "power_apps",
  "power_automate",
  "apis",
  "integration",
  "figma",
  "modeling",
  "support",
] as const;

export type SkillId = (typeof SKILL_IDS)[number];

const iconClass = "h-7 w-7 shrink-0 sm:h-8 sm:w-8";

export function SkillIconGroup({ id }: { id: SkillId }) {
  const nodes: { Icon: IconType; color: string }[] = [];

  switch (id) {
    case "python":
      nodes.push({ Icon: SiPython, color: "#3776AB" });
      break;
    case "django":
      nodes.push({ Icon: SiDjango, color: "#092E20" });
      break;
    case "sql":
      nodes.push({ Icon: SiPostgresql, color: "#4169E1" });
      break;
    case "html_css":
      nodes.push({ Icon: SiHtml5, color: "#E34F26" });
      nodes.push({ Icon: SiCss, color: "#1572B6" });
      break;
    case "git_github":
      nodes.push({ Icon: SiGit, color: "#F05032" });
      nodes.push({ Icon: SiGithub, color: "currentColor" });
      break;
    case "power_apps":
      nodes.push({ Icon: TbBrandOffice, color: "#D83B01" });
      break;
    case "power_automate":
      nodes.push({ Icon: TbBrandAzure, color: "#0078D4" });
      break;
    case "apis":
      nodes.push({ Icon: SiSwagger, color: "#85EA2D" });
      break;
    case "integration":
      nodes.push({ Icon: TbPlugConnected, color: "var(--accent)" });
      break;
    case "figma":
      nodes.push({ Icon: SiFigma, color: "#F24E1E" });
      break;
    case "modeling":
      nodes.push({ Icon: TbDatabase, color: "#6366f1" });
      break;
    case "support":
      nodes.push({ Icon: SiZendesk, color: "#03363D" });
      break;
    default:
      break;
  }

  return (
    <span className="flex items-center gap-1.5" aria-hidden>
      {nodes.map(({ Icon, color }, i) => (
        <Icon key={i} className={iconClass} style={{ color }} />
      ))}
    </span>
  );
}

const REPO_LANG_ICONS: Partial<Record<string, IconType>> = {
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  HTML: SiHtml5,
  CSS: SiCss,
  "Jupyter Notebook": SiPython,
  Dockerfile: SiDocker,
  Shell: SiGit,
  React: SiReact,
  "Node.js": SiNodedotjs,
  Vue: SiVuedotjs,
};

export function RepoLangIcon({ name }: { name: string }) {
  const Icon = REPO_LANG_ICONS[name];
  if (!Icon) return null;
  return <Icon className="h-3.5 w-3.5 shrink-0 opacity-90" aria-hidden />;
}
