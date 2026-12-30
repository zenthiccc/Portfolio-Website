import { cacheLife, cacheTag } from "next/cache";
import { focusKeywords } from "./data";
import { rankRepos } from "./rank";
import snapshot from "./repos.snapshot.json";

export type Repo = {
  name: string;
  description: string | null;
  url: string;
  homepage?: string | null;
  language: string | null;
  pushedAt: string;
  createdAt: string;
  stars: number;
  topics: string[];
};

// Homepages not shown as a live demo: this site, and demos that are offline.
const HIDDEN_HOSTS = new Set([
  "josephduronjr.vercel.app", // this site
  "notism.herokuapp.com",
  "sneakrsapp.herokuapp.com",
  "nextjs-zenthiccc.vercel.app",
]);

function normalizeHomepage(homepage: string | null | undefined): string | null {
  const raw = homepage?.trim();
  if (!raw) return null;
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    if (HIDDEN_HOSTS.has(parsed.hostname)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

const USERNAME = process.env.GITHUB_USERNAME ?? "zenthiccc";

export async function getRepos(): Promise<Repo[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("repos");

  const rankOptions = { owner: USERNAME, focusKeywords, now: Date.now() };

  try {
    const res = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated&visibility=public`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          ...(process.env.GITHUB_TOKEN
            ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
            : {}),
        },
      },
    );

    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);

    const data: Array<{
      name: string;
      description: string | null;
      html_url: string;
      homepage: string | null;
      language: string | null;
      pushed_at: string;
      created_at: string;
      stargazers_count: number;
      topics?: string[];
      fork: boolean;
      archived: boolean;
    }> = await res.json();

    if (!Array.isArray(data)) throw new Error("Unexpected GitHub payload");

    const repos = data
      .filter((repo) => !repo.fork && !repo.archived)
      .map((repo) => ({
        name: repo.name,
        description: repo.description ?? null,
        url: repo.html_url,
        homepage: normalizeHomepage(repo.homepage),
        language: repo.language ?? null,
        pushedAt: repo.pushed_at,
        createdAt: repo.created_at,
        stars: repo.stargazers_count ?? 0,
        topics: repo.topics ?? [],
      }));

    return rankRepos(repos, rankOptions);
  } catch {
    return rankRepos(snapshot, rankOptions);
  }
}
