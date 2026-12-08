import { ArrowUpRight, GitFork, Star } from "lucide-react";
import {
  type GithubRepo,
  daysSince,
  formatRankingDate,
  formatStarDelta,
  formatStars,
  getGithubRankings,
  licenseLabel,
} from "@/lib/github";

function rankOf(repo: GithubRepo, rankMode: "overall" | "category"): number {
  return rankMode === "category" ? repo.rank_category : repo.rank_overall;
}

export default function RankingTable({
  repos,
  isZh,
  rankMode = "overall",
  showCategory = false,
}: {
  repos: GithubRepo[];
  isZh: boolean;
  rankMode?: "overall" | "category";
  showCategory?: boolean;
}) {
  if (repos.length === 0) return null;

  const categories = getGithubRankings().categories;

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:block overflow-hidden rounded-xl border border-border/60 bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left font-medium w-12">#</th>
              <th className="px-4 py-3 text-left font-medium">
                {isZh ? "项目" : "Project"}
              </th>
              {showCategory && (
                <th className="px-3 py-3 text-left font-medium">
                  {isZh ? "分类" : "Category"}
                </th>
              )}
              <th className="px-3 py-3 text-right font-medium">
                {isZh ? "Stars" : "Stars"}
              </th>
              <th className="px-3 py-3 text-right font-medium">
                {isZh ? "7 天" : "7d"}
              </th>
              <th className="px-3 py-3 text-left font-medium">
                {isZh ? "语言" : "Language"}
              </th>
              <th className="px-4 py-3 text-left font-medium">
                {isZh ? "最近提交" : "Last commit"}
              </th>
            </tr>
          </thead>
          <tbody>
            {repos.map((repo) => {
              const slow = daysSince(repo.pushed_at) > 180;
              const delta = repo.stars_7d;
              return (
                <tr
                  key={repo.repo}
                  className="border-t border-border/50 align-top hover:bg-muted/30 transition-colors"
                >
                  <td className="px-4 py-4 text-sm font-semibold text-muted-foreground tabular-nums">
                    {rankOf(repo, rankMode)}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-foreground hover:text-primary inline-flex items-center gap-1"
                      >
                        {repo.name}
                        <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
                      </a>
                      {repo.stale && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                          {isZh ? "数据未更新" : "Stale data"}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground font-mono mt-0.5">
                      {repo.repo}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed max-w-xl">
                      {isZh ? repo.why_zh : repo.why_en}
                    </p>
                    {repo.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {repo.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                  {showCategory && (
                    <td className="px-3 py-4 text-xs text-muted-foreground whitespace-nowrap">
                      {(() => {
                        const cat = categories.find((c) => c.id === repo.category);
                        return isZh ? cat?.name_zh || repo.category : cat?.name || repo.category;
                      })()}
                    </td>
                  )}
                  <td className="px-3 py-4 text-right">
                    <span className="inline-flex items-center gap-1 font-semibold tabular-nums">
                      <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-400" />
                      {formatStars(repo.stars, isZh)}
                    </span>
                    <div className="text-[10px] text-muted-foreground mt-0.5 inline-flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      {formatStars(repo.forks, isZh)}
                    </div>
                  </td>
                  <td
                    className={`px-3 py-4 text-right text-xs font-medium tabular-nums ${
                      delta === null
                        ? "text-muted-foreground"
                        : delta > 0
                          ? "text-green-600"
                          : delta < 0
                            ? "text-red-500"
                            : "text-muted-foreground"
                    }`}
                    title={
                      delta === null
                        ? isZh
                          ? "累计满两周后显示"
                          : "Available after two weekly snapshots"
                        : undefined
                    }
                  >
                    {formatStarDelta(delta)}
                  </td>
                  <td className="px-3 py-4 text-xs text-muted-foreground whitespace-nowrap">
                    {repo.language || "—"}
                    <div className="text-[10px] mt-0.5">
                      {licenseLabel(repo.license, isZh)}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-xs text-muted-foreground whitespace-nowrap">
                    {formatRankingDate(repo.pushed_at, isZh)}
                    {slow && (
                      <div className="text-[10px] text-amber-600 mt-0.5">
                        {isZh ? "维护放缓" : "Slow maintenance"}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="md:hidden space-y-3">
        {repos.map((repo) => {
          const slow = daysSince(repo.pushed_at) > 180;
          const delta = repo.stars_7d;
          return (
            <div
              key={repo.repo}
              className="rounded-xl border border-border/60 bg-card p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                      {rankOf(repo, rankMode)}
                    </span>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-foreground hover:text-primary truncate"
                    >
                      {repo.name}
                    </a>
                  </div>
                  <div className="text-[11px] text-muted-foreground font-mono mt-0.5 truncate">
                    {repo.repo}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-sm font-semibold tabular-nums flex items-center gap-1 justify-end">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-400" />
                    {formatStars(repo.stars, isZh)}
                  </div>
                  <div
                    className={`text-[11px] tabular-nums ${
                      delta !== null && delta > 0
                        ? "text-green-600"
                        : delta !== null && delta < 0
                          ? "text-red-500"
                          : "text-muted-foreground"
                    }`}
                  >
                    {delta === null
                      ? isZh
                        ? "7 天：—"
                        : "7d: —"
                      : `${isZh ? "7 天" : "7d"}: ${formatStarDelta(delta)}`}
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                {isZh ? repo.why_zh : repo.why_en}
              </p>
              <div className="flex items-center justify-between mt-3 text-[10px] text-muted-foreground">
                <span>
                  {repo.language || "—"} · {licenseLabel(repo.license, isZh)}
                </span>
                <span>
                  {formatRankingDate(repo.pushed_at, isZh)}
                  {slow ? (isZh ? " · 维护放缓" : " · slow") : ""}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
