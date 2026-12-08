"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, History, Star } from "lucide-react";
import { getBookmarkedTools } from "@/lib/bookmarks";
import { getRecentTools } from "@/lib/recent";

interface MiniTool {
  slug: string;
  name: string;
  description: string;
  description_zh: string | null;
  price: string;
  rating: number;
  category_id: string;
}

export default function RecentlyViewed({ isZh }: { isZh: boolean }) {
  const [tools, setTools] = useState<MiniTool[] | null>(null);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    const saved = getBookmarkedTools();
    setSavedSlugs(saved);
    const slugs = Array.from(new Set([...saved, ...getRecentTools(8)])).slice(0, 8);
    if (slugs.length === 0) {
      setTools([]);
      return;
    }

    fetch(`/api/tools/mini?slugs=${encodeURIComponent(slugs.join(","))}`)
      .then((res) => res.json())
      .then((data: unknown) => {
        if (!Array.isArray(data)) {
          setTools([]);
          return;
        }
        const bySlug = new Map(
          (data as MiniTool[]).map((tool) => [tool.slug, tool])
        );
        setTools(
          slugs
            .map((slug) => bySlug.get(slug))
            .filter((tool): tool is MiniTool => Boolean(tool))
        );
      })
      .catch(() => setTools([]));
  }, []);

  // Hidden for first-time visitors and while loading — no empty shell.
  if (!tools || tools.length === 0) return null;

  const title =
    savedSlugs.length > 0
      ? isZh
        ? "你的收藏与最近浏览"
        : "Your saved tools & recently viewed"
      : isZh
        ? "最近浏览"
        : "Recently viewed";
  const hrefFor = (slug: string) => `${isZh ? "/zh/tools" : "/tools"}/${slug}`;

  return (
    <section className="border-b border-border/60 bg-muted/20 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold flex items-center gap-2">
            <History className="w-4 h-4 text-primary" />
            {title}
          </h2>
          <Link
            href={isZh ? "/zh/bookmarks" : "/bookmarks"}
            className="text-xs text-primary hover:underline flex items-center gap-1"
          >
            {isZh ? "我的收藏" : "My bookmarks"}
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-1 px-1">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={hrefFor(tool.slug)}
              className="flex-shrink-0 w-52 rounded-lg border border-border/60 bg-card p-3 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium truncate">{tool.name}</span>
                {savedSlugs.includes(tool.slug) && (
                  <Bookmark className="w-3.5 h-3.5 text-primary fill-primary/20 flex-shrink-0" />
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                {isZh ? tool.description_zh || tool.description : tool.description}
              </p>
              <div className="flex items-center justify-between mt-2 text-[11px] text-muted-foreground">
                <span>{tool.price}</span>
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  {tool.rating}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
