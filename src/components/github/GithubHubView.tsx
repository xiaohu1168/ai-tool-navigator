import Link from "next/link";
import { ArrowRight, RefreshCw, Star } from "lucide-react";
import GithubIcon from "@/components/github/GithubIcon";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import CategoryCards from "@/components/github/CategoryCards";
import RankingTable from "@/components/github/RankingTable";
import { githubHubCopy } from "@/lib/githubContent";
import {
  formatRankingDate,
  formatStars,
  getGithubRankings,
  getTopRepos,
} from "@/lib/github";

const relatedArticles = [
  {
    slug: "github-open-source-ai-ranking-2026",
    en: "The most notable open-source AI projects on GitHub in 2026",
    zh: "2026 年 GitHub 上最值得关注的 AI 开源项目",
  },
  {
    slug: "open-source-ai-coding-assistants",
    en: "Open-source AI coding assistants compared",
    zh: "开源 AI 编程助手怎么选：主流项目对比",
  },
];

export default function GithubHubView({ isZh }: { isZh: boolean }) {
  const rankings = getGithubRankings();
  const copy = isZh ? githubHubCopy.zh : githubHubCopy.en;
  const topRepos = getTopRepos(20);
  const updated = formatRankingDate(rankings.generated_at, isZh);
  const prefix = isZh ? "/zh" : "";

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: isZh ? "GitHub 上 star 最多的 AI 开源项目" : "GitHub's most-starred AI projects",
    itemListElement: topRepos.map((repo, index) => ({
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

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/50 bg-gradient-to-b from-primary/[0.06] via-background to-background dark:from-primary/[0.08]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary mb-4">
              <GithubIcon className="w-3.5 h-3.5" />
              {copy.badge}
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              {copy.title}
            </h1>
            <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl">
              {copy.subtitle}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-400" />
                {copy.statsLabels.stars} {formatStars(rankings.stats.stars, isZh)}
              </span>
              <span>
                {rankings.stats.repos} {copy.statsLabels.repos}
              </span>
              <span className="inline-flex items-center gap-1">
                <RefreshCw className="w-3.5 h-3.5" />
                {copy.statsLabels.updated}: {updated}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 w-full">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">{copy.categoriesTitle}</h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              {isZh
                ? "四个分类覆盖从写代码到搭知识库的主要开源方案。"
                : "Four categories covering the main open-source paths from coding to knowledge work."}
            </p>
          </div>
        </div>
        <CategoryCards
          categories={rankings.categories}
          repos={rankings.repos}
          isZh={isZh}
        />
      </section>

      {/* Leaderboard */}
      <section className="bg-muted/30 dark:bg-slate-900/40 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl md:text-2xl font-bold">{copy.topTitle}</h2>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">
                {copy.topSubtitle}
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-muted-foreground border border-border/60 rounded-full px-2.5 py-1 bg-card">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              {isZh ? "每周更新" : "Updated weekly"}
            </span>
          </div>
          <RankingTable repos={topRepos} isZh={isZh} showCategory />
          <p className="text-[11px] text-muted-foreground mt-3">
            {isZh
              ? "7 天变化需要累计两周快照后显示；当前为首次收录。数据来源：GitHub REST API。"
              : "The 7-day column appears after two weekly snapshots; this is the first snapshot. Source: GitHub REST API."}
          </p>
        </div>
      </section>

      {/* Methodology */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 w-full">
        <div className="grid lg:grid-cols-2 gap-6 md:gap-10">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">{copy.methodologyTitle}</h2>
            <ul className="mt-4 space-y-2.5">
              {copy.methodology.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              {isZh
                ? "发现数据异常或想推荐项目？"
                : "Spotted an issue or want to suggest a project?"}{" "}
              <Link href={`${prefix}/contact`} className="text-primary hover:underline">
                {isZh ? "联系我们" : "Contact us"}
              </Link>
              。
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold">{copy.relatedTitle}</h2>
            <div className="mt-4 space-y-3">
              {relatedArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`${prefix}/blog/${article.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-card p-4 hover:border-primary/40 transition-all"
                >
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">
                    {isZh ? article.zh : article.en}
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 md:px-6 pb-10 md:pb-16 w-full">
        <h2 className="text-xl md:text-2xl font-bold text-center mb-5">
          {copy.faqTitle}
        </h2>
        <Accordion className="w-full">
          {copy.faq.map((item, index) => (
            <AccordionItem key={item.q} value={`github-faq-${index}`}>
              <AccordionTrigger className="text-sm md:text-base">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </main>
  );
}
