import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ToolCard from "@/components/ToolCard";
import CategoryCard from "@/components/CategoryCard";
import AdBanner from "@/components/AdBanner";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Star, ExternalLink, ArrowRight, ChevronRight, Eye, Clock } from "lucide-react";
import { getFeaturedTools, getCategories, getAllTools, type Tool, type Category } from "@/lib/tools";
import { getBlogPosts as dbGetBlogPosts } from "@/lib/db";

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

const categoryGuideIcons: Record<string, { emoji: string; gradient: string }> = {
  coding: { emoji: "💻", gradient: "from-blue-50 to-indigo-50 border-blue-200 hover:border-blue-400" },
  writing: { emoji: "✍️", gradient: "from-purple-50 to-pink-50 border-purple-200 hover:border-purple-400" },
  design: { emoji: "🎨", gradient: "from-orange-50 to-red-50 border-orange-200 hover:border-orange-400" },
  seo: { emoji: "🔍", gradient: "from-green-50 to-teal-50 border-green-200 hover:border-green-400" },
  marketing: { emoji: "📢", gradient: "from-yellow-50 to-amber-50 border-yellow-200 hover:border-yellow-400" },
  devops: { emoji: "⚙️", gradient: "from-slate-50 to-gray-100 border-slate-200 hover:border-slate-400" },
  productivity: { emoji: "📋", gradient: "from-teal-50 to-emerald-50 border-teal-200 hover:border-teal-400" },
  voice: { emoji: "🎙️", gradient: "from-violet-50 to-purple-50 border-violet-200 hover:border-violet-400" },
  video: { emoji: "🎬", gradient: "from-rose-50 to-pink-50 border-rose-200 hover:border-rose-400" },
  analytics: { emoji: "📊", gradient: "from-cyan-50 to-sky-50 border-cyan-200 hover:border-cyan-400" },
  education: { emoji: "📚", gradient: "from-lime-50 to-green-50 border-lime-200 hover:border-lime-400" },
  "customer-service": { emoji: "🤖", gradient: "from-fuchsia-50 to-pink-50 border-fuchsia-200 hover:border-fuchsia-400" },
};

async function getBlogPosts(): Promise<HomeBlogPost[]> {
  try {
    const posts = await dbGetBlogPosts();
    return (posts as unknown as HomeBlogPost[]).slice(0, 3);
  } catch {
    return [];
  }
}

export const metadata: { title: string; description: string } = {
  title: "Hey AI Hub 中文版 — 精选 AI 工具目录",
  description: "发现、比较并选择最适合编码、写作、设计、SEO 等领域的 AI 工具。",
};

export default async function HomeZh() {
  const [categories, allTools, featuredTools] = await Promise.all([
    getCategories(),
    getAllTools(),
    getFeaturedTools(6),
  ]);
  const latestTools = allTools.slice(0, 6) as Tool[];
  const blogPosts = await getBlogPosts();

  return (
    <>
      <Header />

      <main className="flex flex-col min-h-[calc(100vh-3.5rem)]">
        {/* 头部区域 */}
        <section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-12 pb-10 md:pt-20 md:pb-16 lg:pt-28 lg:pb-20">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_60%_40%,rgba(11,95,255,0.08),transparent_60%)]" />
          <div className="relative max-w-4xl mx-auto px-4 md:px-6 text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full px-4 py-1.5 text-xs font-medium mb-5">
              <Star className="w-3 h-3 fill-current" />
              精选 AI 工具目录
            </div>
            <h1 className="text-[1.75rem] sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 tracking-tight text-foreground leading-tight sm:leading-tight md:leading-tight">
              找到最适合你的 <span className="text-primary">AI 工具</span>
            </h1>
            <p className="text-sm md:text-lg text-muted-foreground mb-6 md:mb-10 max-w-[36rem] md:max-w-2xl mx-auto leading-relaxed">
              发现、比较并选择最适合编码、写作、设计、SEO 等领域的 AI 工具。
            </p>
            <Link
              href="/zh/search"
              className="inline-flex items-center gap-2 bg-[#0b5fff] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#0947d6] transition-colors shadow-sm text-base justify-center cursor-pointer !text-white"
              style={{ minHeight: "48px" }}
            >
              <Search className="w-4 h-4" />
              浏览全部工具
            </Link>
            <div className="flex flex-wrap justify-center gap-2 md:gap-3 mt-5 md:mt-6 text-xs text-muted-foreground px-2">
              <span>热门：</span>
              {["Cursor", "ChatGPT", "Claude", "Midjourney", "Windsurf"].map((keyword) => (
                <Link
                  key={keyword}
                  href={`/zh/search?q=${encodeURIComponent(keyword)}`}
                  className="px-2.5 py-1 bg-background/80 border border-border/40 rounded-full hover:border-primary/40 hover:text-primary transition-colors whitespace-nowrap"
                >
                  {keyword}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 广告横幅 */}
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <AdBanner />
        </div>

        {/* 分类精选 */}
        <section className="py-10 md:py-16 bg-gradient-to-b from-muted/20 to-transparent dark:from-muted/30 dark:to-transparent">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl md:text-2xl font-bold">分类精选</h2>
                <p className="text-sm text-muted-foreground mt-1">按工作流浏览工具</p>
              </div>
              <Link href="/zh/search" className="text-sm text-primary hover:underline flex items-center gap-1">
                查看全部 <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3">
            {categories.slice(0, 12).map((cat: Category) => {
              const iconInfo = categoryGuideIcons[cat.id] || { emoji: "📁", gradient: "from-gray-50 to-gray-100 border-gray-200 hover:border-gray-400" };
              return (
                <Link key={cat.id} href={`/zh/best/${cat.id}`}>
                  <div className="rounded-xl border border-border/60 hover:border-primary/30 hover:shadow-md transition-all p-3 md:p-4 flex flex-col items-center text-center group cursor-pointer bg-card hover:bg-primary/[0.02]">
                    <div className="text-xl md:text-2xl mb-1.5">{iconInfo.emoji}</div>
                    <h3 className="font-medium text-xs md:text-sm group-hover:text-primary transition-colors leading-tight">{cat.name}</h3>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{cat.count}</p>
                  </div>
                </Link>
              );
            })}
          </div>
          </div>
        </section>

        {/* 编辑推荐 */}
        <section className="bg-muted/30 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl md:text-2xl font-bold">编辑推荐</h2>
                <p className="text-sm text-muted-foreground mt-1">由编辑团队人工挑选</p>
              </div>
              <Link href="/zh/search" className="text-sm text-primary hover:underline flex items-center gap-1">
                查看全部 <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {featuredTools.map((tool: Tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        {/* 最新收录 */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold">最新收录</h2>
              <p className="text-sm text-muted-foreground mt-1">最近加入目录的工具</p>
            </div>
            <Link href="/zh/search" className="text-sm text-primary hover:underline flex items-center gap-1">
              查看全部 <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {latestTools.map((tool: Tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* 博客预览 */}
        {blogPosts.length > 0 && (
          <section className="bg-muted/30 dark:bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold">来自博客</h2>
                  <p className="text-sm text-muted-foreground mt-1">深度洞察与对比评测</p>
                </div>
                <Link href="/zh/blog" className="text-sm text-primary hover:underline flex items-center gap-1">
                  阅读全文 <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
                {blogPosts.map((post) => (
                  <Link key={post.slug} href={`/zh/blog/${post.slug}`} className="group">
                    <Card className="border-border/60 hover:shadow-md transition-all hover:border-primary/30 h-full">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2 text-xs">
                          <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">{post.category}</span>
                          <span className="text-muted-foreground">{post.date}</span>
                        </div>
                        <h3 className="font-semibold text-sm mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title_zh || post.title}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                          {(post.content_zh || post.content).substring(0, 100)}...
                        </p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {post.views}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 常见问题 */}
        <section className="max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-16">
          <div className="text-center mb-8">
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
                可以！使用我们的"提交工具"表单推荐工具，编辑团队评估后如果符合质量标准就会加入目录。
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </main>

      <Footer />
    </>
  );
}
