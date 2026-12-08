import Link from "next/link";
import { Eye, ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AdBanner from "@/components/AdBanner";
import SponsoredSlot from "@/components/SponsoredSlot";
import MarkdownContent from "@/components/MarkdownContent";
import { getBlogPostBySlug, getBlogPosts, incrementBlogPostViews } from "@/lib/db";

export const dynamic = "force-dynamic";

interface BlogPost {
  slug: string;
  title: string;
  content: string;
  category: string;
  date: string;
  views: number;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.content.replace(/\*\*/g, '').replace(/#{1,6}\s/g, '').substring(0, 160).trim() + '...',
    openGraph: {
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://heyaihub.com'}/api/og?type=blog&title=${encodeURIComponent(post.title)}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    alternates: {
      canonical: `https://heyaihub.com/blog/${post.slug}`,
      languages: {
        en: `https://heyaihub.com/blog/${post.slug}`,
        zh: `https://heyaihub.com/zh/blog/${post.slug}`,
      },
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let post: BlogPost | null = null;
  try {
    const dbPost = await getBlogPostBySlug(slug);
    if (dbPost) {
      post = dbPost as unknown as BlogPost;
      incrementBlogPostViews(slug).catch(() => {});
    }
  } catch { /* ignore */ }

  let relatedArticles: BlogPost[] = [];
  if (post) {
    try {
      const allPosts = await getBlogPosts();
      relatedArticles = allPosts.filter((p: any) => p.category === post.category && p.slug !== post.slug).slice(0, 3);
    } catch { /* ignore */ }
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Post not found</h1>
          <Link href="/blog" className="text-primary hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: post.title,
              description: post.content.replace(/\*\*/g, '').substring(0, 160).trim(),
              url: `https://heyaihub.com/blog/${post.slug}`,
              datePublished: post.date,
              dateModified: post.date,
              image: [`https://heyaihub.com/api/og?type=blog&title=${encodeURIComponent(post.title)}`],
              author: { "@type": "Organization", name: "Hey AI Hub" },
              publisher: { "@type": "Organization", name: "Hey AI Hub", url: "https://heyaihub.com" },
              articleSection: post.category,
              mainEntityOfPage: { "@type": "WebPage", "@id": `https://heyaihub.com/blog/${post.slug}` },
            }),
          }}
        />
        <Link href="/blog" className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-1 mb-6">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{post.title}</h1>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full text-xs font-medium">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> {post.views}
            </span>
          </div>
        </div>

        <MarkdownContent content={post.content} />

        <SponsoredSlot />

        <AdBanner />

        {relatedArticles.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-4 text-foreground">Related articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedArticles.map((a: any) => (
                <Link
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  className="block border border-border rounded-lg p-4 hover:border-primary transition-colors"
                >
                  <div className="text-xs font-medium text-primary mb-1">{a.category}</div>
                  <div className="text-sm font-medium text-foreground line-clamp-2">{a.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">{a.date}</div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-border">
          <Link href="/blog" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to all posts
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
