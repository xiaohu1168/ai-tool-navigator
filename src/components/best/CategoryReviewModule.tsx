import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { CategoryReview } from "@/lib/categoryReviews";

interface CategoryReviewModuleProps {
  review: CategoryReview;
  isZh: boolean;
}

export default function CategoryReviewModule({ review, isZh }: CategoryReviewModuleProps) {
  const l = (text: { en: string; zh: string }) => (isZh ? text.zh : text.en);
  const prefix = isZh ? "/zh" : "";
  const toolHref = (slug: string) => `${prefix}/tools/${slug}`;
  const postHref = (slug: string) => `${prefix}/blog/${slug}`;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: review.faq.map((item) => ({
      "@type": "Question",
      name: l(item.q),
      acceptedAnswer: { "@type": "Answer", text: l(item.a) },
    })),
  };

  const picksJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: isZh ? `编辑推荐的${review.slug === "voice" ? "语音" : "视频"} AI 工具` : `Editor picks for AI ${review.slug} tools`,
    itemListElement: review.picks.map((pick, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: pick.name,
      url: `https://heyaihub.com${toolHref(pick.slug)}`,
    })),
  };

  return (
    <div className="space-y-10 md:space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(picksJsonLd) }}
      />

      {/* Intro + verdict */}
      <section>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[11px] font-medium text-primary">
            {l(review.kicker)}
          </span>
          <span className="text-[11px] text-muted-foreground">
            {isZh
              ? `价格与套餐核对于 ${review.lastChecked} · 以官网为准`
              : `Pricing and plans checked ${review.lastChecked} · official sites prevail`}
          </span>
        </div>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl">
          {l(review.intro)}
        </p>

        <div className="mt-5 rounded-2xl border border-primary/15 bg-primary/[0.04] p-4 md:p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-2">
            <Check className="w-4 h-4" />
            {isZh ? "编辑结论" : "The verdict"}
          </div>
          <p className="text-sm md:text-[15px] text-foreground leading-relaxed">
            {l(review.verdict)}
          </p>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {review.picks.map((pick) => (
            <Link
              key={pick.slug}
              href={toolHref(pick.slug)}
              className="group rounded-xl border border-border/60 bg-card p-4 hover:border-primary/40 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-medium uppercase tracking-wide text-primary bg-primary/10 rounded px-1.5 py-0.5">
                  {l(pick.label)}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </div>
              <h3 className="mt-2 text-sm font-semibold text-foreground">{pick.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{l(pick.summary)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Comparison table */}
      <section>
        <h2 className="text-lg md:text-xl font-bold text-foreground mb-1">
          {isZh ? "横向对比" : "Comparison at a glance"}
        </h2>
        <p className="text-xs text-muted-foreground mb-4">
          {isZh
            ? "只列进入候选名单的工具；完整列表见页面下方。"
            : "Only the shortlisted tools. The full directory list is below."}
        </p>

        <div className="hidden md:block overflow-x-auto rounded-xl border border-border/60 bg-card">
          <table className="w-full min-w-[860px] text-left text-xs">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-3 py-2.5 font-medium">{isZh ? "工具" : "Tool"}</th>
                <th className="px-3 py-2.5 font-medium">{isZh ? "最适合" : "Best for"}</th>
                <th className="px-3 py-2.5 font-medium">{isZh ? "免费额度" : "Free tier"}</th>
                <th className="px-3 py-2.5 font-medium">{isZh ? "商用" : "Commercial"}</th>
                <th className="px-3 py-2.5 font-medium">{isZh ? "优势" : "Strengths"}</th>
                <th className="px-3 py-2.5 font-medium">{isZh ? "价格" : "Pricing"}</th>
              </tr>
            </thead>
            <tbody>
              {review.comparison.map((row) => (
                <tr key={row.slug} className="border-t border-border/50 align-top">
                  <td className="px-3 py-3 font-medium whitespace-nowrap">
                    <Link href={toolHref(row.slug)} className="text-foreground hover:text-primary">
                      {row.name}
                    </Link>
                  </td>
                  <td className="px-3 py-3 text-foreground/90">{l(row.bestFor)}</td>
                  <td className="px-3 py-3 text-muted-foreground">{l(row.freeTier)}</td>
                  <td className="px-3 py-3 text-muted-foreground">{l(row.commercial)}</td>
                  <td className="px-3 py-3 text-muted-foreground">{l(row.strengths)}</td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{l(row.pricing)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="md:hidden space-y-3">
          {review.comparison.map((row) => (
            <div key={row.slug} className="rounded-xl border border-border/60 bg-card p-4">
              <Link href={toolHref(row.slug)} className="text-sm font-semibold text-foreground hover:text-primary">
                {row.name}
              </Link>
              <dl className="mt-2 space-y-1.5 text-xs">
                <div className="flex gap-3">
                  <dt className="w-20 flex-shrink-0 text-muted-foreground">{isZh ? "最适合" : "Best for"}</dt>
                  <dd className="text-foreground/90">{l(row.bestFor)}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 flex-shrink-0 text-muted-foreground">{isZh ? "免费" : "Free"}</dt>
                  <dd className="text-foreground/90">{l(row.freeTier)}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 flex-shrink-0 text-muted-foreground">{isZh ? "商用" : "Commercial"}</dt>
                  <dd className="text-foreground/90">{l(row.commercial)}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 flex-shrink-0 text-muted-foreground">{isZh ? "优势" : "Strengths"}</dt>
                  <dd className="text-foreground/90">{l(row.strengths)}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 flex-shrink-0 text-muted-foreground">{isZh ? "价格" : "Pricing"}</dt>
                  <dd className="text-foreground/90">{l(row.pricing)}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Evaluation dimensions */}
      <section>
        <h2 className="text-lg md:text-xl font-bold text-foreground mb-1">
          {isZh ? "我们怎么评估" : "How we evaluate"}
        </h2>
        <p className="text-xs text-muted-foreground mb-4">
          {isZh
            ? "这五项决定一个工具能否进入候选名单。这是编辑判断，不是实验室基准测试。"
            : "These five criteria decide whether a tool makes the shortlist. This is an editorial process, not a lab benchmark."}
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {review.dimensions.map((dim, index) => (
            <div key={dim.label.en} className="rounded-xl border border-border/60 bg-card p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground">
                  {index + 1}
                </span>
                <h3 className="text-sm font-semibold text-foreground">{l(dim.label)}</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{l(dim.desc)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Scenarios */}
      <section>
        <h2 className="text-lg md:text-xl font-bold text-foreground mb-1">
          {isZh ? "按场景选" : "Choose by workflow"}
        </h2>
        <p className="text-xs text-muted-foreground mb-4">
          {isZh ? "先确定任务，再选工具，比按热度排名更可靠。" : "Pick the job first. It is more reliable than following a popularity ranking."}
        </p>
        <div className="rounded-xl border border-border/60 bg-card divide-y divide-border/50">
          {review.scenarios.map((item) => (
            <div key={item.scenario.en} className="p-4 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6">
              <h3 className="text-sm font-semibold text-foreground sm:w-44 flex-shrink-0">
                {l(item.scenario)}
              </h3>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground leading-relaxed">{l(item.recommendation)}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.slugs.map((slug) => {
                    const row = review.comparison.find((c) => c.slug === slug);
                    if (!row) return null;
                    return (
                      <Link
                        key={slug}
                        href={toolHref(slug)}
                        className="inline-flex items-center gap-1 rounded-md border border-border/60 bg-muted/40 px-2 py-1 text-[11px] text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                      >
                        {row.name}
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-lg md:text-xl font-bold text-foreground mb-1">
          {isZh ? "常见问题" : "Frequently asked questions"}
        </h2>
        <p className="text-xs text-muted-foreground mb-4">
          {isZh ? "关于免费额度、商用授权和语言支持的几个高频问题。" : "The questions that come up most often about free tiers, licensing, and language support."}
        </p>
        <Accordion className="rounded-xl border border-border/60 bg-card px-4">
          {review.faq.map((item, index) => (
            <AccordionItem key={item.q.en} value={`review-faq-${index}`}>
              <AccordionTrigger className="text-sm">{l(item.q)}</AccordionTrigger>
              <AccordionContent className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                {l(item.a)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Related reading */}
      <section>
        <h2 className="text-lg md:text-xl font-bold text-foreground mb-4">
          {isZh ? "延伸阅读" : "Further reading"}
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          {review.related.map((post) => (
            <Link
              key={post.slug}
              href={postHref(post.slug)}
              className="group rounded-xl border border-border/60 bg-card p-4 hover:border-primary/40 hover:shadow-sm transition-all"
            >
              <h3 className="text-sm font-medium text-foreground leading-snug group-hover:text-primary transition-colors">
                {l(post.title)}
              </h3>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                {isZh ? "阅读文章" : "Read the article"}
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="flex gap-2 rounded-xl border border-border/60 bg-muted/30 p-3 text-[11px] text-muted-foreground leading-relaxed">
        <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <p>
          {isZh
            ? `价格、免费额度和商用条款会变化，本页信息核对于 ${review.lastChecked}，下单前请以工具官网为准。评分是编辑初评，不是基准测试结果，也不构成对具体使用效果的保证。`
            : `Prices, free-tier limits, and commercial terms change. This page was checked on ${review.lastChecked}; confirm on the vendor site before subscribing. Scores are an initial editorial rating, not benchmark results or a guarantee of outcomes.`}
        </p>
      </div>
    </div>
  );
}
