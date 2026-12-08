"use client";

import { useState, useEffect, useCallback } from "react";
import { getAllTools } from "@/lib/tools";
import { getBookmarkedTools } from "@/lib/bookmarks";
import ToolCard from "@/components/ToolCard";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Bookmark } from "lucide-react";

export default function BookmarksContentZh() {
  const [tools, setTools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadBookmarks = useCallback(async () => {
    const all = await getAllTools();
    const slugs = getBookmarkedTools();
    const bookmarked = all.filter((t) => slugs.includes(t.slug));
    setTools(bookmarked);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadBookmarks();
  }, [loadBookmarks]);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") loadBookmarks();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("storage", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("storage", onVisible);
    };
  }, [loadBookmarks]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">我的收藏</h1>

        {loading ? (
          <div className="text-gray-500 py-16 text-center">加载中...</div>
        ) : tools.length === 0 ? (
          <div className="text-center py-16">
            <Bookmark className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-lg font-semibold text-foreground mb-2">还没有收藏工具</h2>
            <p className="text-sm text-muted-foreground mb-6">
              去浏览我们的工具目录，把喜欢的工具收藏起来吧。
            </p>
            <Link
              href="/zh/search"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              去浏览
            </Link>
          </div>
        ) : (
          <div>
            <p className="text-sm text-muted-foreground mb-4">已收藏 {tools.length} 个工具</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
