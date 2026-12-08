import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import GithubIcon from "@/components/github/GithubIcon";
import { formatStars, getGithubRankings, getTopRepos } from "@/lib/github";

export default function GithubRankingBanner({ isZh }: { isZh: boolean }) {
  const rankings = getGithubRankings();
  const top = getTopRepos(3);

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-2 md:py-4">
      <div className="rounded-2xl border border-border/60 bg-card p-5 md:p-7 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_15%,rgba(11,95,255,0.10),transparent_55%)] dark:bg-[radial-gradient(circle_at_82%_15%,rgba(59,130,246,0.18),transparent_55%)]" />
        <div className="relative flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[11px] text-primary mb-3">
              <GithubIcon className="w-3.5 h-3.5" />
              {isZh ? "每周更新的开源榜单" : "Open-source rankings, updated weekly"}
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">
              {isZh ? "GitHub 上最火的 AI 开源项目" : "GitHub's most-starred AI projects"}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-2 max-w-xl leading-relaxed">
              {isZh
                ? `${rankings.stats.repos} 个活跃项目，覆盖 AI 编程、Agent、本地大模型与 RAG。star、许可证、最近提交每周刷新。`
                : `${rankings.stats.repos} active projects across coding, agents, local LLMs, and RAG. Stars, licenses, and recent activity refresh weekly.`}
            </p>
            <Link
              href={isZh ? "/zh/github" : "/github"}
              className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-primary-foreground bg-primary hover:bg-primary/90 transition-colors rounded-lg px-3 py-2"
            >
              {isZh ? "查看完整榜单" : "View the full ranking"}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="w-full lg:w-72 flex-shrink-0 space-y-2">
            {top.map((repo) => (
              <a
                key={repo.repo}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-border/60 bg-muted/40 px-3 py-2 hover:bg-muted/70 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium text-foreground truncate">
                    {repo.name}
                  </div>
                  <div className="text-[10px] text-muted-foreground font-mono truncate">
                    {repo.repo}
                  </div>
                </div>
                <span className="text-[11px] text-muted-foreground tabular-nums inline-flex items-center gap-1 flex-shrink-0">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-400" />
                  {formatStars(repo.stars, isZh)}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
