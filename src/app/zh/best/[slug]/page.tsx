import Link from 'next/link';
import { getAllTools } from '@/lib/tools';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AdInContent from '@/components/AdBanner';
import SponsoredSlot from '@/components/SponsoredSlot';
import CategoryReviewModule from '@/components/best/CategoryReviewModule';
import { getCategoryReview } from '@/lib/categoryReviews';
import { Star } from 'lucide-react';

export const dynamic = "force-dynamic";

const bestOfGuidesZh = {
  coding: { title: '2026 年最佳 AI 编码工具', desc: '面向开发者的顶级 AI 编码助手', intro: 'AI 编码工具已经彻底改变了开发者编写、调试和部署代码的方式。以下是 2026 年最佳的 AI 编码工具，按评分和实际表现排名。' },
  writing: { title: '2026 年最佳 AI 写作工具', desc: '面向内容创作者的顶级 AI 写作助手', intro: 'AI 写作工具帮助你比任何时候都快地产出内容。从博客文章到营销文案，以下是 2026 年可用的最佳 AI 写作工具。' },
  design: { title: '2026 年最佳 AI 设计工具', desc: '顶级 AI 驱动的设计平台', intro: 'AI 设计工具涵盖从图像生成平台到 AI 增强的专业设计软件。以下是 2026 年最值得推荐的几款。' },
  seo: { title: '2026 年最佳 AI SEO 工具', desc: '顶级 AI 驱动的 SEO 平台', intro: 'AI SEO 工具将关键词研究、内容优化和竞品分析合而为一。以下是 2026 年能帮你提升排名的最佳 AI SEO 工具。' },
  marketing: { title: '2026 年最佳 AI 营销工具', desc: '助力增长的顶级 AI 营销平台', intro: 'AI 营销工具覆盖社交媒体、邮件营销和分析。以下是 2026 年最佳的 AI 营销工具。' },
  devops: { title: '2026 年最佳 AI DevOps 工具', desc: '顶级 AI DevOps 平台', intro: 'AI 驱动的 DevOps 工具助力部署、监控和基础设施管理。以下是 2026 年最值得推荐的几款。' },
  productivity: { title: '2026 年最佳 AI 效率工具', desc: '助你提升生产力的顶级 AI 工具', intro: 'AI 效率工具帮助你整理工作、管理项目并保持专注。以下是 2026 年最值得推荐的几款。' },
  video: { title: '2026 年最佳 AI 视频工具', desc: '顶级 AI 视频平台', intro: 'AI 视频工具是增长最快的类别。从文本生成视频到 AI 驱动的剪辑，以下是 2026 年最值得推荐的几款。' },
  voice: { title: '2026 年最佳 AI 语音工具', desc: '顶级 AI 语音生成平台', intro: 'AI 语音工具涵盖从文本转语音到语音克隆。以下是 2026 年可用的最佳 AI 语音工具。' },
  analytics: { title: '2026 年最佳 AI 数据分析工具', desc: '顶级 AI 数据分析平台', intro: 'AI 数据分析平台帮助你理解数据并做出更好的决策。以下是 2026 年最值得推荐的几款。' },
  education: { title: '2026 年最佳 AI 教育工具', desc: '顶级 AI 学习平台', intro: 'AI 教育工具让学习更加普及、更加个性化。以下是 2026 年最值得推荐的几款。' },
  "customer-service": { title: '2026 年最佳 AI 客服工具', desc: '顶级 AI 客服平台', intro: 'AI 客服工具涵盖从聊天机器人到客服台自动化。以下是 2026 年最值得推荐的几款。' }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = bestOfGuidesZh[slug as keyof typeof bestOfGuidesZh];
  if (!guide) return { title: '最佳 AI 工具' };
  const review = getCategoryReview(slug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://heyaihub.com';
  return {
    title: guide.title,
    description: review ? review.metaDescription.zh : guide.desc,
    alternates: {
      canonical: `${siteUrl}/zh/best/${slug}`,
      languages: {
        en: `${siteUrl}/best/${slug}`,
        zh: `${siteUrl}/zh/best/${slug}`,
      },
    },
    openGraph: {
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://heyaihub.com'}/api/og?type=best&title=${encodeURIComponent(guide.title)}`,
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
  };
}

export default async function ZhBestOfPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = bestOfGuidesZh[slug as keyof typeof bestOfGuidesZh];
  if (!guide) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center"><p className="text-muted-foreground">未找到分类</p></main>
        <Footer />
      </div>
    );
  }
  const review = getCategoryReview(slug);
  const allTools = await getAllTools();
  const categoryTools = allTools.filter(t => t.category && t.category.toLowerCase().replace(/\s+/g, '-') === slug).sort((a, b) => b.rating - a.rating);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-3 md:px-4 py-5 md:py-8 w-full">
        <div className="mb-5 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{guide.title}</h1>
          <p className="text-sm text-muted-foreground mb-4">
            {review ? '编辑评测 · 按评分与场景匹配度排序' : '我们的精选推荐 · 按评分与品质排名'}
          </p>
          {review ? (
            <CategoryReviewModule review={review} isZh={true} />
          ) : (
            <div className="bg-primary/5 rounded-xl p-4 md:p-5 border border-primary/20">
              <p className="text-sm text-foreground leading-relaxed">{guide.intro}</p>
            </div>
          )}
        </div>

        <SponsoredSlot />

        {review && <AdInContent />}

        {review && (
          <div className="mb-4 md:mb-5">
            <h2 className="text-lg md:text-xl font-bold text-foreground">{review.toolListTitle.zh}</h2>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{review.toolListNote.zh}</p>
          </div>
        )}

        <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
          {categoryTools.map((tool, index) => (
            <div key={tool.id} className="border border-border rounded-xl p-4 md:p-5 hover:shadow-md transition-shadow bg-card">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm md:text-base">{index + 1}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <h3 className="font-semibold text-base md:text-lg"><Link href={'/zh/tools/' + tool.slug} className="hover:text-primary">{tool.name}</Link></h3>
                      <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{tool.description_zh || tool.description}</p>
                    </div>
                    <div className="flex items-center gap-1 ml-3 flex-shrink-0">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{tool.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <Link href={'/zh/tools/' + tool.slug} className="text-xs text-primary hover:underline !text-primary">查看评测</Link>
                    <a href={tool.url} target="_blank" rel="noopener noreferrer" className="text-xs bg-primary text-primary-foreground px-3 py-1 rounded hover:bg-primary/90 inline-flex items-center gap-1 !text-primary-foreground">免费试用 &rarr;</a>
                    <span className="text-xs text-muted-foreground ml-auto">{tool.price}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!review && <AdInContent />}

        {!review && (
          <div className="bg-muted/40 rounded-xl p-4 md:p-5 mb-5 md:mb-8 border border-border">
            <h2 className="font-semibold mb-3 text-sm">我们的排名方式</h2>
            <ul className="text-xs text-foreground space-y-1.5 list-disc list-inside">
              <li><strong>评分</strong>：基于整体用户满意度和功能品质</li>
              <li><strong>价格性价比</strong>：综合考虑免费套餐与成本效益</li>
              <li><strong>易用性</strong>：用户能多快获得实际价值</li>
            </ul>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
