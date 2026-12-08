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

export const revalidate = 300;

interface HomeBlogPost {
  id: string;
  slug: string;
  title: string;
  content: string;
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

export default async function Home() {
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
  // Without real click data, do not show a zeroed leaderboard or use arbitrary
  // tools as "popular" — fall back to editorial picks instead.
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
          isZh={false}
          toolCount={toolCount}
          categoryCount={visibleCategoryCount}
          popularTools={popularTools}
        />

        <RecentlyViewed isZh={false} />

        <NewAndPopular
          latest={latestTools}
          mostClicked={clickLeaderboard}
          isZh={false}
        />

        <CategoryGrid
          categories={categories}
          counts={categoryCounts}
          isZh={false}
        />

        <GithubRankingBanner isZh={false} />

        {/* Editor's picks — the curation signal, not a paid placement. */}
        {editorPicks.length > 0 && (
          <section className="bg-muted/30 dark:bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
              <SectionHeader
                title="Editor's picks"
                subtitle="Hand-picked and scored by our editors."
                href="/editorial"
                linkLabel="How we evaluate"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {editorPicks.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* One ad slot, after the page has delivered value. */}
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <AdBanner />
        </div>

        <PopularComparisons posts={comparisonPosts} isZh={false} />

        <NewsletterBand isZh={false} />

        {blogPosts.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
            <SectionHeader
              title="From our blog"
              subtitle="Insights and comparisons"
              href="/blog"
              linkLabel="Read more"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
              {blogPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                  <Card className="border-border/60 hover:shadow-md transition-all hover:border-primary/30 h-full">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-2 text-xs">
                        <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                          {post.category}
                        </span>
                        <span className="text-muted-foreground">
                          {formatPostDate(post.date, false)}
                        </span>
                      </div>
                      <h3 className="font-semibold text-sm mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                        {post.content.substring(0, 100)}...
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
            <h2 className="text-xl md:text-2xl font-bold">Frequently Asked Questions</h2>
            <p className="text-sm text-muted-foreground mt-2">Everything you need to know</p>
          </div>
          <Accordion className="w-full">
            <AccordionItem value="faq-1">
              <AccordionTrigger className="text-sm md:text-base">What is the best AI tool in 2026?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                The best AI tool depends on your needs. For coding, Cursor and GitHub Copilot are top choices. For writing, ChatGPT and Claude lead. Browse our categories to find the perfect tool for your workflow.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="faq-2">
              <AccordionTrigger className="text-sm md:text-base">Are free AI tools worth using?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Absolutely! Many AI tools offer generous free tiers. Codeium provides free code completion, ChatGPT has a free version, and many design tools offer free trials.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="faq-3">
              <AccordionTrigger className="text-sm md:text-base">How do you select tools for this directory?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                We manually test and review each tool. Our evaluation criteria include ease of use, feature quality, pricing value, reliability, and privacy practices.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="faq-4">
              <AccordionTrigger className="text-sm md:text-base">Can I submit a tool for review?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Yes! Use our Submit a Tool form to suggest a tool. Our team will evaluate it and add it if it meets our quality criteria.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </main>

      <Footer />
    </>
  );
}
