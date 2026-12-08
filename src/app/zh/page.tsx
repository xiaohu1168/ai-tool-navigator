import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ToolCard from "@/components/ToolCard";
import AdBanner from "@/components/AdBanner";
import HeroSearch from "@/components/home/HeroSearch";
import RecentlyViewed from "@/components/home/RecentlyViewed";
import NewAndPopular from "@/components/home/NewAndPopular";
import CategoryGrid from "@/components/home/CategoryGrid";
import GithubRankingBanner from "@/components/github/GithubRankingBanner";
import SectionHeader from "@/components/home/SectionHeader";
import PopularComparisons from "@/components/home/PopularComparisons";
import NewsletterBand from "@/components/home/NewsletterBand";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Eye } from "lucide-react";
import {
  getFeaturedTools,
  getCategories,
  getLatestTools,
  getMostClickedTools,
  getToolCount,
  getCategoryCounts,
  type Tool,
} from "@/lib/tools";
import { getBlogPosts as dbGetBlogPosts } from "@/lib/db";
import { formatPostDate } from "@/lib/format";
import { zhBlogCategory } from "@/lib/blogCategories";

export const revalidate = 300;

interface HomeBlogPost {
  id: string;
  slug: string;
  title: string;
  title_zh?: string | null;
  content: string;
  content_zh?: string | null;
  category: string;
  date: string;
  views: number;
}

async function getBlogPosts(): Promise<HomeBlogPost[]> {
  try {
    const posts = await dbGetBlogPosts();
    return posts as unknown as HomeBlogPost[];
  } catch {
    return [];
  }
}

export const metadata: { title: string; description: string } = {
  title: "Hey AI Hub 中文版 — 精选 AI 工具目录",
  description: "发现、比较并选择最适合编码、写作、设计、SEO 等领域的 AI 工具。",
};

export default async function HomeZh() {
  const [categories, latestTools, mostClickedTools, featuredTools, toolCount, categoryCounts, allPosts] =
    await Promise.all([
      getCategories(),
      getLatestTools(6),
      getMostClickedTools(6),
      getFeaturedTools(6),
      getToolCount(),
      getCategoryCounts(),
      getBlogPosts(),
    ]);

  const visibleCategoryCount = categories.filter(
    (category) =>
      !category.id.includes("_") &&
      (categoryCounts[category.id] ?? category.count ?? 0) > 0
  ).length;

  const editorPicks: Tool[] =
    featuredTools.length > 0 ? featuredTools : mostClickedTools;
  // 没有真实点击数据时，不展示全零榜单，也不用任意工具冒充“热门”。
  const hasClickData = (mostClickedTools[0]?.click_count ?? 0) > 0;
  const clickLeaderboard = hasClickData ? mostClickedTools : [];
  const popularTools = (hasClickData ? mostClickedTools : featuredTools)
    .slice(0, 5)
    .map((tool) => ({
      name: tool.name,
      slug: tool.slug,
    }));
  const comparisonPosts = allPosts
    .filter((post) => post.category === "Comparison")
    .slice(0, 6);
  const blogPosts = allPosts.slice(0, 3);

  return (
    <>
      <Header />

      <main className="flex flex-col min-h-[calc(100vh-3.5rem)]">
        <HeroSearch
          isZh
          toolCount={toolCount}
          categoryCount={visibleCategoryCount}
          popularTools={popularTools}
        />

        <RecentlyViewed isZh />

        <NewAndPopular
          latest={latestTools}
          mostClicked={clickLeaderboard}
          isZh
        />

        <CategoryGrid
          categories={categories}
          counts={categoryCounts}
          isZh
        />

        <GithubRankingBanner isZh />

        {editorPicks.length > 0 && (
          <section className="bg-muted/30 dark:bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
              <SectionHeader
                title="编辑精选"
                subtitle="由编辑人工挑选并评分。"
                href="/zh/editorial"
                linkLabel="评测标准"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {editorPicks.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <AdBanner />
        </div>

        <PopularComparisons posts={comparisonPosts} isZh />

        <NewsletterBand isZh />

        {blogPosts.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
            <SectionHeader
              title="来自博客"
              subtitle="深度洞察与对比评测"
              href="/zh/blog"
              linkLabel="阅读更多"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
              {blogPosts.map((post) => (
                <Link key={post.slug} href={`/zh/blog/${post.slug}`} className="group">
                  <Card className="border-border/60 hover:shadow-md transition-all hover:border-primary/30 h-full">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-2 text-xs">
                        <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                          {zhBlogCategory(post.category)}
                        </span>
                        <span className="text-muted-foreground">
                          {formatPostDate(post.date, true)}
                        </span>
                      </div>
                      <h3 className="font-semibold text-sm mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title_zh || post.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                        {(post.content_zh || post.content).substring(0, 100)}...
                      </p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" /> {post.views}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
          <div className="text-center mb-6">
            <h2 className="text-xl md:text-2xl font-bold">常见问题</h2>
            <p className="text-sm text-muted-foreground mt-2">你需要了解的一切</p>
          </div>
          <Accordion className="w-full">
            <AccordionItem value="faq-1">
              <AccordionTrigger className="text-sm md:text-base">2026 年最好的 AI 工具是哪个？</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                取决于你的需求。编码领域，Cursor 和 GitHub Copilot 是首选。写作领域，ChatGPT 和 Claude 领先。浏览我们的分类，找到最适合你工作流的工具。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="faq-2">
              <AccordionTrigger className="text-sm md:text-base">免费 AI 工具值得使用吗？</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                绝对值得！许多 AI 工具提供免费套餐，功能相当强大。Codeium 提供免费代码补全，ChatGPT 有免费版本，许多设计工具也提供免费试用。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="faq-3">
              <AccordionTrigger className="text-sm md:text-base">你们如何筛选目录中的工具？</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                我们人工测试和评估每一个工具。评估标准包括易用性、功能质量、性价比、稳定性和隐私保护。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="faq-4">
              <AccordionTrigger className="text-sm md:text-base">可以提交工具吗？</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                可以！使用我们的「提交工具」表单推荐工具，编辑团队评估后如果符合质量标准就会加入目录。
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </main>

      <Footer />
    </>
  );
}
