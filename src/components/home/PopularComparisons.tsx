import Link from "next/link";
import SectionHeader from "@/components/home/SectionHeader";
import { formatPostDate } from "@/lib/format";

export interface ComparisonPost {
  slug: string;
  title: string;
  title_zh?: string | null;
  content: string;
  content_zh?: string | null;
  category: string;
  date: string;
}

function excerpt(text: string): string {
  return text
    .replace(/[#*`>[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 110);
}

export default function PopularComparisons({
  posts,
  isZh,
}: {
  posts: ComparisonPost[];
  isZh: boolean;
}) {
  const items = posts.slice(0, 6);
  if (items.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <SectionHeader
        title={isZh ? "热门对比" : "Popular comparisons"}
        subtitle={
          isZh
            ? "先看对比，再做决定"
            : "Make the decision easier with a side-by-side read"
        }
        href={isZh ? "/zh/blog" : "/blog"}
        linkLabel={isZh ? "全部文章" : "All articles"}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {items.map((post) => {
          const title = isZh ? post.title_zh || post.title : post.title;
          const body = isZh ? post.content_zh || post.content : post.content;
          return (
            <Link
              key={post.slug}
              href={`${isZh ? "/zh/blog" : "/blog"}/${post.slug}`}
              className="group rounded-xl border border-border/60 bg-card p-4 hover:border-primary/40 hover:shadow-sm transition-all"
            >
              <span className="text-[11px] font-medium text-primary">
                {isZh ? "对比" : "Comparison"}
              </span>
              <h3 className="text-sm font-semibold mt-1 line-clamp-2 group-hover:text-primary transition-colors">
                {title}
              </h3>
              <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">
                {excerpt(body)}
              </p>
              <span className="text-[11px] text-muted-foreground mt-2 block">
                {formatPostDate(post.date, isZh)}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
