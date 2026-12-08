"use client";

import { useState, useEffect, useCallback } from "react";
import { getAllTools } from "@/lib/tools";
import { getBookmarkedTools } from "@/lib/bookmarks";
import ToolCard from "@/components/ToolCard";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Bookmark } from "lucide-react";

export default function BookmarksContent() {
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

  // Reload when returning to this tab (e.g. user opened /bookmarks in a second tab)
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
        <h1 className="text-2xl md:text-3xl font-bold mb-6">My Bookmarks</h1>

        {loading ? (
          <div className="text-gray-500 py-16 text-center">Loading...</div>
        ) : tools.length === 0 ? (
          <div className="text-center py-16">
            <Bookmark className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-lg font-semibold text-foreground mb-2">No bookmarked tools yet</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Browse our catalog and save the tools you love to your bookmarks.
            </p>
            <Link
              href="/search"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              Browse tools
            </Link>
          </div>
        ) : (
          <div>
            <p className="text-sm text-muted-foreground mb-4">{tools.length} saved tool{tools.length !== 1 ? "s" : ""}</p>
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
