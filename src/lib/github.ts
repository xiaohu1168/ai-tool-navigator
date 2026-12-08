import rankingsData from "../../data/github_rankings.json";

export interface GithubHistoryPoint {
  date: string;
  stars: number;
}

export interface GithubRepo {
  repo: string;
  category: string;
  name: string;
  why_zh: string;
  why_en: string;
  tags: string[];
  stars: number;
  forks: number;
  language: string | null;
  license: string | null;
  pushed_at: string;
  created_at: string | null;
  archived: boolean;
  description: string | null;
  topics: string[];
  html_url: string;
  homepage: string | null;
  history: GithubHistoryPoint[];
  stars_7d: number | null;
  rank_overall: number;
  rank_category: number;
  stale?: boolean;
  fetched_at?: string;
}

export interface GithubCategory {
  id: string;
  name: string;
  name_zh: string;
}

export interface GithubRankings {
  generated_at: string;
  source: string;
  categories: GithubCategory[];
  stats: {
    repos: number;
    stars: number;
  };
  repos: GithubRepo[];
}

const rankings = rankingsData as unknown as GithubRankings;

export function getGithubRankings(): GithubRankings {
  return rankings;
}

export function getCategoryRepos(categoryId: string, limit = 10): GithubRepo[] {
  return rankings.repos
    .filter((repo) => repo.category === categoryId && !repo.archived)
    .sort((a, b) => b.stars - a.stars)
    .slice(0, limit);
}

export function getTopRepos(limit = 20): GithubRepo[] {
  return rankings.repos
    .filter((repo) => !repo.archived)
    .sort((a, b) => b.stars - a.stars)
    .slice(0, limit);
}

export function formatStars(stars: number, isZh: boolean): string {
  if (isZh) {
    if (stars >= 10000) return `${(stars / 10000).toFixed(2).replace(/\.?0+$/, "")}万`;
    return stars.toLocaleString("zh-CN");
  }
  if (stars >= 1000000) return `${(stars / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  if (stars >= 1000) return `${(stars / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return stars.toLocaleString("en-US");
}

export function formatStarDelta(delta: number | null): string {
  if (delta === null) return "—";
  if (delta === 0) return "0";
  return `${delta > 0 ? "+" : ""}${delta.toLocaleString("en-US")}`;
}

/** Whole days between an ISO timestamp and now. Fixed at render/build time. */
export function daysSince(iso: string): number {
  const time = new Date(iso).getTime();
  if (Number.isNaN(time)) return Number.POSITIVE_INFINITY;
  return Math.floor((Date.now() - time) / 86400000);
}

export function licenseLabel(license: string | null, isZh: boolean): string {
  if (!license || license === "NOASSERTION") return isZh ? "自定义" : "Custom";
  return license;
}

export function formatRankingDate(iso: string, isZh: boolean): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString(isZh ? "zh-CN" : "en-US", {
    year: "numeric",
    month: isZh ? "long" : "short",
    day: "numeric",
  });
}
