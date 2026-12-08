import Link from "next/link";
import SectionHeader from "@/components/home/SectionHeader";
import type { Category } from "@/lib/tools";

const categoryIcons: Record<string, string> = {
  coding: "💻",
  writing: "✍️",
  design: "🎨",
  seo: "🔍",
  marketing: "📢",
  devops: "⚙️",
  productivity: "📋",
  voice: "🎙️",
  video: "🎬",
  analytics: "📊",
  education: "📚",
  "customer-service": "🤖",
};

const zhCategoryNames: Record<string, string> = {
  coding: "编码",
  writing: "写作",
  design: "设计",
  seo: "SEO",
  marketing: "营销",
  devops: "DevOps",
  productivity: "效率",
  voice: "语音",
  video: "视频",
  analytics: "数据分析",
  education: "教育",
  "customer-service": "客服",
};

export default function CategoryGrid({
  categories,
  counts,
  isZh,
}: {
  categories: Category[];
  counts: Record<string, number>;
  isZh: boolean;
}) {
  const visible = categories
    .filter((category) => !category.id.includes("_"))
    .map((category) => ({
      ...category,
      liveCount: counts[category.id] ?? category.count ?? 0,
    }))
    .filter((category) => category.liveCount > 0)
    .sort((a, b) => b.liveCount - a.liveCount || a.name.localeCompare(b.name))
    .slice(0, 12);

  if (visible.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <SectionHeader
        title={isZh ? "按分类浏览" : "Browse by category"}
        subtitle={isZh ? "从你的工作流出发找工具" : "Start from your workflow"}
        href={isZh ? "/zh/search" : "/search"}
        linkLabel={isZh ? "全部工具" : "All tools"}
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3">
        {visible.map((category) => {
          const icon = categoryIcons[category.id] || "📁";
          const categoryHref = `${isZh ? "/zh/category" : "/category"}/${category.id}`;
          const bestHref = `${isZh ? "/zh/best" : "/best"}/${category.id}`;
          return (
            <div
              key={category.id}
              className="rounded-xl border border-border/60 hover:border-primary/30 hover:shadow-md transition-all p-3 md:p-4 flex flex-col items-center text-center group bg-card hover:bg-primary/[0.02]"
            >
              <Link href={categoryHref} className="flex flex-col items-center w-full">
                <span className="text-xl md:text-2xl mb-1.5" aria-hidden="true">
                  {icon}
                </span>
                <h3 className="font-medium text-xs md:text-sm group-hover:text-primary transition-colors leading-tight">
                  {isZh ? zhCategoryNames[category.id] || category.name : category.name}
                </h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {isZh ? `${category.liveCount} 个工具` : `${category.liveCount} tools`}
                </p>
              </Link>
              <Link
                href={bestHref}
                className="text-[10px] text-muted-foreground hover:text-primary transition-colors mt-1.5"
              >
                {isZh ? "最佳榜单 →" : "Best of →"}
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
