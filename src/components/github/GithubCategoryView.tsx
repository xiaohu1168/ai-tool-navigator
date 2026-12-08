import Link from "next/link";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import GithubIcon from "@/components/github/GithubIcon";
import RankingTable from "@/components/github/RankingTable";
import { githubCategoryContent } from "@/lib/githubContent";
import {
  formatRankingDate,
  formatStars,
  getCategoryRepos,
  getGithubRankings,
} from "@/lib/github";
import { getAllTools } from "@/lib/tools";

export default async function GithubCategoryView({
  categoryId,
  isZh,
}: {
  categoryId: string;
  isZh: boolean;
}) {
  const rankings = getGithubRankings();
  const category = rankings.categories.find((item) => item.id === categoryId);
  const content = githubCategoryContent[categoryId];
  if (!category || !content) return null;

  const repos = getCategoryRepos(categoryId, 10);
  const totalStars = repos.reduce((sum, repo) => sum + repo.stars, 0);
  const updated = formatRankingDate(rankings.generated_at, isZh);
  const prefix = isZh ? "/zh" : "";

  let relatedTools: { slug: string; name: string; description: string }[] = [];
  try {
    const tools = await getAllTools();
    relatedTools = content.relatedToolSlugs
      .map((slug) => tools.find((tool) => tool.slug === slug))
      .filter(Boolean)
      .map((tool) => ({
        slug: tool!.slug,
        name: tool!.name,
        description: isZh
          ? tool!.description_zh || tool!.description
          : tool!.description,
      }))
      .slice(0, 4);
  } catch {
    relatedTools = [];
  }

  const articles = [
    {
      slug:
        categoryId === "coding"
          ? "open-source-ai-coding-assistants"
          : "github-open-source-ai-ranking-2026",
      en:
        categoryId === "coding"
          ? "Open-source AI coding assistants compared"
          : "The most notable open-source AI projects on GitHub in 2026",
      zh:
        categoryId === "coding"
          ? "开源 AI 编程助手怎么选：主流项目对比"
          : "2026 年 GitHub 上最值得关注的 AI 开源项目",
    },
    {
      slug: "github-open-source-ai-ranking-2026",
      en: "The most notable open-source AI projects on GitHub in 2026",
      zh: "2026 年 GitHub 上最值得关注的 AI 开源项目",
    },
  ].filter((article, index, list) => list.findIndex((a) => a.slug === article.slug) === index);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: isZh ? `${content.titleZh}开源项目榜单` : `Open-source ${content.title} rankings`,
    itemListElement: repos.map((repo, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: repo.name,
      url: repo.html_url,
    })),
  };

  return (
    <main className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />

      <section className="border-b border-border/50 bg-gradient-to-b from-primary/[0.05] to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
          <Link
            href={`${prefix}/github`}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {isZh ? "全部 GitHub 榜单" : "All GitHub rankings"}
          </Link>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary mb-3">
            <GithubIcon className="w-3.5 h-3.5" />
            {isZh ? "开源项目榜单" : "Open-source ranking"}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {isZh ? content.titleZh : content.title}
          </h1>
          <p className="mt-2 text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
            {isZh ? content.subtitleZh : content.subtitle}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span>
              {repos.length} {isZh ? "个项目" : "projects"}
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-400" />
              {isZh ? "累计 star" : "combined stars"} {formatStars(totalStars, isZh)}
            </span>
            <span>
              {isZh ? "更新于" : "Updated"} {updated}
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10 w-full">
        <div className="rounded-xl border border-border/60 bg-card p-5 md:p-6">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isZh ? content.introZh : content.intro}
          </p>
          <div className="mt-4 pt-4 border-t border-border/50">
            <h2 className="text-sm font-semibold mb-2">
              {isZh ? "怎么选" : "How to choose"}
            </h2>
            <ul className="space-y-1.5">
              {(isZh ? content.chooseZh : content.choose).map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6">
          <RankingTable repos={repos} isZh={isZh} rankMode="category" />
          <p className="text-[11px] text-muted-foreground mt-3">
            {isZh
              ? "按 GitHub stars 排序。star 只代表关注度，不代表质量；7 天变化在累计两周快照后显示。"
              : "Ranked by GitHub stars. Stars measure attention, not quality; the 7-day column appears after two weekly snapshots."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {relatedTools.length > 0 && (
            <div>
              <h2 className="text-base font-semibold mb-3">
                {isZh ? "站内相关工具" : "Related tools on Hey AI Hub"}
              </h2>
              <div className="space-y-2">
                {relatedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`${prefix}/tools/${tool.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-lg border border-border/60 bg-card p-3 hover:border-primary/40 transition-all"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium group-hover:text-primary">
                        {tool.name}
                      </div>
                      <div className="text-xs text-muted-foreground line-clamp-1">
                        {tool.description}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-base font-semibold mb-3">
              {isZh ? "延伸阅读" : "Read next"}
            </h2>
            <div className="space-y-2">
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`${prefix}/blog/${article.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-lg border border-border/60 bg-card p-3 hover:border-primary/40 transition-all"
                >
                  <span className="text-sm font-medium group-hover:text-primary">
                    {isZh ? article.zh : article.en}
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
