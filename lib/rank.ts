import type { Repo } from "./github";

const DAY_MS = 86_400_000;
const RECENCY_HALF_LIFE_DAYS = 180;

const PRACTICE_REPO =
  /\b(csci|cs)[\s_-]?\d+|\b(hw|homework|coursework|elective|basics|tutorial|exercises?)\b|\blab works?\b|\bdemo-repository\b|\b(js|py)-projects\b/i;

export type RankOptions = {
  owner: string;
  focusKeywords: readonly string[];
  now: number;
};

export function scoreRepo(
  repo: Repo,
  { owner, focusKeywords, now }: RankOptions,
): number {
  // Underscores count as word characters, so "_hw" would not match \bhw\b.
  const text = [repo.name, repo.description ?? "", ...repo.topics]
    .join(" ")
    .replaceAll("_", " ")
    .toLowerCase();
  // Padded so keywords match whole words, and "full stack" matches "full-stack".
  const words = ` ${text.split(/[^a-z0-9]+/).join(" ")} `;
  const pushedAt = Date.parse(repo.pushedAt);
  const daysSincePush = Math.max(0, (now - pushedAt) / DAY_MS);
  const activeDays = Math.max(0, (pushedAt - Date.parse(repo.createdAt)) / DAY_MS);
  const descriptionLength = repo.description?.trim().length ?? 0;
  const focusMatches = focusKeywords.filter((keyword) =>
    words.includes(` ${keyword} `),
  ).length;

  let score = 0;
  score += repo.homepage ? 25 : 0;
  score += 25 * 0.5 ** (daysSincePush / RECENCY_HALF_LIFE_DAYS);
  score += Math.min(24, focusMatches * 8);
  score += Math.min(20, 5 * Math.log2(1 + repo.stars));
  score += descriptionLength >= 40 ? 15 : descriptionLength > 0 ? 5 : 0;
  score += Math.min(10, activeDays / 3);
  score += Math.min(6, repo.topics.length * 2);

  const name = repo.name.toLowerCase();
  const isProfileRepo =
    name === owner.toLowerCase() || name === `${owner.toLowerCase()}.github.io`;
  if (isProfileRepo || PRACTICE_REPO.test(text)) score -= 40;

  return score;
}

export function rankRepos(repos: Repo[], options: RankOptions): Repo[] {
  return repos
    .map((repo) => ({ repo, score: scoreRepo(repo, options) }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        Date.parse(b.repo.pushedAt) - Date.parse(a.repo.pushedAt),
    )
    .map(({ repo }) => repo);
}
