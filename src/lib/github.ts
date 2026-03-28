import { repoPreviewImagePath, repoUsesCardPreview } from "@/lib/content-assets";

export type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
};

export type GithubRepoEnriched = GithubRepo & {
  languages: string[];
  previewUrl: string;
};

const USER = "nkf-kiefer";

const HEADERS = {
  Accept: "application/vnd.github+json",
  "User-Agent": "natalia-portfolio",
} as const;

export function buildRepoPreviewUrl(owner: string, repo: string): string {
  const params = new URLSearchParams({
    name: "1",
    owner: "1",
    language: "1",
    description: "1",
    font: "Inter",
    pattern: "Solid",
    theme: "Dark",
  });
  return `https://socialify.git.ci/${owner}/${encodeURIComponent(repo)}?${params}`;
}

async function fetchRepoLanguages(
  owner: string,
  repo: string,
): Promise<string[]> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/languages`,
      { headers: HEADERS, next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as Record<string, number>;
    return Object.entries(data)
      .sort((a, b) => b[1] - a[1])
      .map(([lang]) => lang);
  } catch {
    return [];
  }
}

export async function getGithubReposEnriched(): Promise<GithubRepoEnriched[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${USER}/repos?per_page=12&sort=updated`,
      { headers: HEADERS, next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as GithubRepo[];
    const repos = data.filter(
      (r) => !r.fork && r.name.toLowerCase() !== USER.toLowerCase(),
    );

    const enriched = await Promise.all(
      repos.map(async (r) => {
        const languages = await fetchRepoLanguages(USER, r.name);
        return {
          ...r,
          languages:
            languages.length > 0
              ? languages
              : r.language
                ? [r.language]
                : [],
          previewUrl: !repoUsesCardPreview(r.name)
            ? ""
            : (repoPreviewImagePath(r.name) ?? buildRepoPreviewUrl(USER, r.name)),
        } satisfies GithubRepoEnriched;
      }),
    );

    return enriched;
  } catch {
    return [];
  }
}
