import Link from "next/link";
import { ArrowRight, Bot, Code2, Cpu, Database } from "lucide-react";
import type { GithubCategory, GithubRepo } from "@/lib/github";
import { formatStars } from "@/lib/github";

const icons: Record<string, typeof Code2> = {
  coding: Code2,
  agents: Bot,
  "local-llm": Cpu,
  rag: Database,
};

const descriptions: Record<string, { en: string; zh: string }> = {
  coding: {
    en: "Terminal agents, IDE assistants, and self-hosted completion.",
    zh: "终端 Agent、IDE 助手与自托管补全。",
  },
  agents: {
    en: "Tool use, multi-agent orchestration, and browser automation.",
    zh: "工具调用、多 Agent 编排与浏览器自动化。",
  },
  "local-llm": {
    en: "Runtimes and interfaces for running models on your own hardware.",
    zh: "在自己硬件上运行模型的运行时与界面。",
  },
  rag: {
    en: "Retrieval pipelines, vector databases, and knowledge apps.",
    zh: "检索管线、向量数据库与知识库应用。",
  },
};

export default function CategoryCards({
  categories,
  repos,
  isZh,
}: {
  categories: GithubCategory[];
  repos: GithubRepo[];
  isZh: boolean;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {categories.map((category) => {
        const Icon = icons[category.id] || Code2;
        const items = repos
          .filter((repo) => repo.category === category.id && !repo.archived)
          .sort((a, b) => b.stars - a.stars);
        const top = items.slice(0, 3);
        return (
          <Link
            key={category.id}
            href={`${isZh ? "/zh/github" : "/github"}/${category.id}`}
            className="group rounded-xl border border-border/60 bg-card p-4 md:p-5 hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <h3 className="font-semibold text-sm md:text-base">
              {isZh ? category.name_zh : category.name}
            </h3>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              {isZh ? descriptions[category.id]?.zh : descriptions[category.id]?.en}
            </p>
            <div className="mt-3 pt-3 border-t border-border/50 text-[11px] text-muted-foreground space-y-1">
              {top.map((repo, index) => (
                <div key={repo.repo} className="flex items-center justify-between gap-2">
                  <span className="truncate">
                    {index + 1}. {repo.name}
                  </span>
                  <span className="tabular-nums flex-shrink-0">
                    {formatStars(repo.stars, isZh)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 text-[11px] text-primary font-medium">
              {isZh
                ? `${items.length} 个项目 · 查看榜单`
                : `${items.length} projects · View ranking`}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
