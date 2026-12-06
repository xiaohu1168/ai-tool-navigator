import { Suspense } from "react";
import { searchTools } from "@/lib/tools";
import ToolCard from "@/components/ToolCard";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "搜索 AI 工具 — 找到最适合你工作流的工具",
  description: "在我们的精选 AI 工具目录中搜索。找到最适合你的 AI 编码、写作、设计、SEO 和效率工具。",
};

async function SearchResultsZh({ query }: { query: string }) {
  const results = await searchTools(query);

    if (!query) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-semibold text-foreground mb-2">搜索 AI 工具</h2>
        <p className="text-gray-500 text-sm">使用导航栏中的搜索框，按名称、描述或标签查找 AI 工具。</p>
      </div>
    );
  }

    if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">未找到与 &quot;{query}&quot; 相关的工具</p>
        <p className="text-gray-400 text-sm mt-2">试试其他关键词，或浏览我们的分类。</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-muted-foreground mb-4">找到 {results.length} 个与 &quot;{query}&quot; 相关的工具</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {results.map((tool: any) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
}

export default async function ZhSearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <Suspense fallback={<div className="text-gray-500">加载中...</div>}>
          <SearchResultsZh query={q || ""} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
