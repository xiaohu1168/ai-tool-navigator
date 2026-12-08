import Link from "next/link";
import { Eye } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AdBanner from "@/components/AdBanner";
import NewsletterSubscribe from "@/components/NewsletterSubscribe";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";
import { getBlogPosts as dbGetBlogPosts } from "@/lib/db";
import { formatPostDate } from "@/lib/format";
import { zhBlogCategory } from "@/lib/blogCategories";

export const metadata: Metadata = {
  title: "博客 — AI 工具洞察、排名与对比评测",
  description: "AI 工具领域的深度洞察、排名与对比评测。",
};

export const dynamic = "force-dynamic";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  content: string;
  title_zh?: string | null;
  content_zh?: string | null;
  category: string;
  date: string;
  views: number;
}

async function getBlogPostsZh(): Promise<BlogPost[]> {
  try {
    const posts = await dbGetBlogPosts();
    return posts as unknown as BlogPost[];
  } catch {
    return [];
  }
}

const categoryBadge: Record<string, string> = {
  "Best Of": "bg-blue-100 text-blue-700",
  Comparison: "bg-purple-100 text-purple-700",
  "How-To": "bg-green-100 text-green-700",
  News: "bg-orange-100 text-orange-700",
};

export default async function ZhBlogPage() {
  const posts = await getBlogPostsZh();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">博客</h1>
            <p className="text-muted-foreground">AI 工具领域的深度洞察、排名与对比评测。</p>
          </div>
          <div className="shrink-0">
            <NewsletterSubscribe isZh={true} compact title="订阅周报" />
          </div>
        </div>

        {posts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">暂无文章，敬请期待！</p>
          </div>
        )}

        <div className="space-y-4">
          {posts.map((post) => (
            <Link key={post.slug} href={`/zh/blog/${post.slug}`} className="block group">
              <Card className="border-border/60 hover:shadow-md transition-all hover:border-primary/20 h-full">
                <CardContent className="p-5 md:p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant="secondary" className={categoryBadge[post.category] || "bg-muted text-muted-foreground"}>
                      {zhBlogCategory(post.category)}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatPostDate(post.date, true)}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1 ml-auto">
                      <Eye className="w-3 h-3" /> {post.views}
                    </span>
                  </div>
                  <h2 className="text-lg md:text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {post.title_zh || post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {(post.content_zh || post.content).substring(0, 200)}...
                  </p>
                  <span className="text-sm text-primary font-medium mt-3 inline-block group-hover:underline">
                    阅读全文 →
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <AdBanner />

        <div className="mt-8 rounded-xl border border-border/60 bg-card p-5 md:p-6 shadow-sm">
          <NewsletterSubscribe isZh={true} title="订阅 AI 工具周报" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
