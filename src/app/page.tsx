import { PortfolioShell } from "@/components/portfolio-shell";
import { getGithubReposEnriched } from "@/lib/github";

export default async function Home() {
  const repos = await getGithubReposEnriched();

  return <PortfolioShell repos={repos} />;
}
