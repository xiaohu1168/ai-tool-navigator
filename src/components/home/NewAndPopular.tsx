import Link from "next/link";
import { ArrowRight, Clock, MousePointerClick, Sparkles, TrendingUp } from "lucide-react";
import type { Tool } from "@/lib/tools";

function relativeAddedLabel(iso: string | null | undefined, isZh: boolean): string | null {
  if (!iso) return null;
  const time = new Date(iso).getTime();
  if (Number.isNaN(time)) return null;
  const days = Math.max(0, Math.floor((Date.now() - time) / (24 * 60 * 60 * 1000)));
  if (days === 0) return isZh ? "今天添加" : "Added today";
  if (days === 1) return isZh ? "昨天添加" : "Added yesterday";
  return isZh ? `${days} 天前添加` : `Added ${days} days ago`;
}

export default function NewAndPopular({
  latest,
  mostClicked,
  isZh,
}: {
  latest: Tool[];
  mostClicked: Tool[];
  isZh: boolean;
}) {
  const latestWithDate = latest.filter((tool) => tool.created_at).slice(0, 5);
  const popular = mostClicked.slice(0, 5);
  if (latestWithDate.length === 0 && popular.length === 0) return null;

  const newest = latestWithDate[0]?.created_at;
  const newestAge = newest ? Date.now() - new Date(newest).getTime() : Infinity;
  const withinWeek = newestAge < 7 * 24 * 60 * 60 * 1000;
  const latestTitle = withinWeek
    ? isZh ? "本周新增" : "New this week"
    : isZh ? "最近收录" : "Recently added";
  const latestSub = withinWeek
    ? isZh ? "刚加入目录的工具" : "Just added to the directory"
    : isZh ? "最近加入目录的工具" : "The newest entries in the directory";

  const toolHref = (slug: string) => `${isZh ? "/zh/tools" : "/tools"}/${slug}`;
  const allToolsHref = isZh ? "/zh/search" : "/search";
  const both = latestWithDate.length > 0 && popular.length > 0;

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className={`grid gap-5 md:gap-6 ${both ? "lg:grid-cols-2" : ""}`}>
        {latestWithDate.length > 0 && (
          <div className="rounded-xl border border-border/60 bg-card p-5 md:p-6">
            <div className="flex items-start justify-between gap-3 mb-1">
              <div>
                <h2 className="text-lg md:text-xl font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  {latestTitle}
                </h2>
                <p className="text-xs text-muted-foreground mt-1">{latestSub}</p>
              </div>
              <Link
                href={allToolsHref}
                className="text-xs text-primary hover:underline flex items-center gap-1 flex-shrink-0 mt-1"
              >
                {isZh ? "全部工具" : "All tools"}
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="mt-3">
              {latestWithDate.map((tool) => {
                const added = relativeAddedLabel(tool.created_at, isZh);
                const description = isZh
                  ? tool.description_zh || tool.description
                  : tool.description;
                return (
                  <Link
                    key={tool.id}
                    href={toolHref(tool.slug)}
                    className="group flex items-start gap-3 py-3 border-b border-border/40 last:border-0"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold flex-shrink-0">
                      {tool.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium group-hover:text-primary transition-colors truncate">
                          {tool.name}
                        </span>
                        {added && (
                          <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full whitespace-nowrap flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5" />
                            {added}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                        {description}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0 mt-0.5">
                      {tool.price}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {popular.length > 0 && (
          <div className="rounded-xl border border-border/60 bg-card p-5 md:p-6">
            <div className="flex items-start justify-between gap-3 mb-1">
              <div>
                <h2 className="text-lg md:text-xl font-bold flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  {isZh ? "站内最常点击" : "Most clicked"}
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  {isZh
                    ? "按站内累计外链点击排名（历史）"
                    : "Ranked by outbound clicks on Hey AI Hub (all time)"}
                </p>
              </div>
            </div>

            <div className="mt-3">
              {popular.map((tool, index) => {
                const description = isZh
                  ? tool.description_zh || tool.description
                  : tool.description;
                return (
                  <Link
                    key={tool.id}
                    href={toolHref(tool.slug)}
                    className="group flex items-center gap-3 py-3 border-b border-border/40 last:border-0"
                  >
                    <span className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300 text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="text-sm font-medium group-hover:text-primary transition-colors">
                        {tool.name}
                      </span>
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                        {description}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground tabular-nums flex items-center gap-1 flex-shrink-0">
                      <MousePointerClick className="w-3 h-3" />
                      {(tool.click_count ?? 0).toLocaleString()}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
