import Link from "next/link";
import { Search, Sparkles } from "lucide-react";

interface HeroSearchProps {
  isZh: boolean;
  toolCount: number;
  categoryCount: number;
  popularTools: { name: string; slug: string }[];
}

const TASKS = {
  en: [
    { label: "Generate a video", query: "video" },
    { label: "Write content", query: "writing" },
    { label: "Automate workflows", query: "automation" },
    { label: "Improve SEO", query: "seo" },
    { label: "Design images", query: "design" },
    { label: "Generate voiceover", query: "voice" },
  ],
  zh: [
    { label: "生成视频", query: "video" },
    { label: "写文案", query: "writing" },
    { label: "自动化工作流", query: "automation" },
    { label: "SEO 优化", query: "seo" },
    { label: "设计图片", query: "design" },
    { label: "生成配音", query: "voice" },
  ],
};

export default function HeroSearch({
  isZh,
  toolCount,
  categoryCount,
  popularTools,
}: HeroSearchProps) {
  const searchPath = isZh ? "/zh/search" : "/search";
  const toolPath = isZh ? "/zh/tools" : "/tools";
  const tasks = isZh ? TASKS.zh : TASKS.en;
  const stats = [
    toolCount > 0 ? (isZh ? `${toolCount} 个工具` : `${toolCount} tools`) : null,
    categoryCount > 0 ? (isZh ? `${categoryCount} 个分类` : `${categoryCount} categories`) : null,
    isZh ? "编辑人工筛选" : "Hand-curated",
  ].filter(Boolean);

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-10 pb-8 md:pt-16 md:pb-12">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_60%_40%,rgba(11,95,255,0.08),transparent_60%)]" />
      <div className="relative max-w-4xl mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full px-4 py-1.5 text-xs font-medium mb-5">
          <Sparkles className="w-3 h-3" />
          {isZh ? "人工筛选的 AI 工具目录" : "A hand-curated directory of AI tools"}
        </div>

        <h1 className="text-[1.75rem] sm:text-3xl md:text-5xl font-bold mb-3 md:mb-4 tracking-tight text-foreground leading-tight">
          {isZh ? (
            <>
              找到真正适合你工作流的 <span className="text-primary">AI 工具</span>
            </>
          ) : (
            <>
              Find the right <span className="text-primary">AI tool</span> for the job
            </>
          )}
        </h1>
        <p className="text-sm md:text-lg text-muted-foreground mb-5 md:mb-7 max-w-[38rem] mx-auto leading-relaxed">
          {isZh
            ? "按任务或名称搜索编码、写作、设计、SEO 等领域的工具。看编辑评分、价格和对比，再决定用哪个。"
            : "Search tools for coding, writing, design, SEO, and more. Compare editor scores, pricing, and alternatives before you commit."}
        </p>

        <form
          action={searchPath}
          method="get"
          role="search"
          className="w-full max-w-2xl"
        >
          <div className="flex flex-col sm:flex-row gap-2 bg-background border border-border shadow-sm rounded-2xl p-2 focus-within:border-primary/40 transition-colors">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
              <input
                type="search"
                name="q"
                placeholder={isZh ? "按任务或工具名搜索，例如“视频”" : "Search by task or tool name, e.g. “video”"}
                aria-label={isZh ? "搜索 AI 工具" : "Search AI tools"}
                className="w-full h-12 pl-11 pr-3 bg-transparent text-sm md:text-base text-foreground placeholder:text-muted-foreground outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-12 px-6 rounded-xl bg-[#0b5fff] text-white font-semibold hover:bg-[#0947d6] transition-colors"
            >
              {isZh ? "搜索" : "Search"}
            </button>
          </div>
        </form>

        <div className="flex flex-wrap justify-center items-center gap-2 mt-5 text-xs text-muted-foreground">
          <span>{isZh ? "按任务试试：" : "Try a task:"}</span>
          {tasks.map((task) => (
            <Link
              key={task.query}
              href={`${searchPath}?q=${encodeURIComponent(task.query)}`}
              className="px-2.5 py-1 bg-background/80 border border-border/40 rounded-full hover:border-primary/40 hover:text-primary transition-colors whitespace-nowrap"
            >
              {task.label}
            </Link>
          ))}
        </div>

        {popularTools.length > 0 && (
          <div className="flex flex-wrap justify-center items-center gap-2 mt-3 text-xs text-muted-foreground">
            <span>{isZh ? "热门工具：" : "Popular tools:"}</span>
            {popularTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`${toolPath}/${tool.slug}`}
                className="px-2.5 py-1 bg-background/80 border border-border/40 rounded-full hover:border-primary/40 hover:text-primary transition-colors whitespace-nowrap"
              >
                {tool.name}
              </Link>
            ))}
          </div>
        )}

        <p className="mt-5 text-xs text-muted-foreground">{stats.join(" · ")}</p>
      </div>
    </section>
  );
}
