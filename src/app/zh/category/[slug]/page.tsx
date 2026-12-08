import Link from 'next/link';
import { getCategories, getToolsByCategory, type Category, type Tool } from '@/lib/tools';
import ToolCard from '@/components/ToolCard';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AdInContent from '@/components/AdBanner';
import SponsoredSlot from '@/components/SponsoredSlot';

export const dynamic = "force-dynamic";

type CategoryKey = 'coding' | 'writing' | 'seo' | 'design' | 'marketing' | 'devops' | 'productivity' | 'voice' | 'video' | 'analytics' | 'education' | 'customer-service';

const categoryGuidesZh: Record<CategoryKey, string> = {
  coding: 'AI 编码工具彻底改变了开发者的编程方式。从智能自动补全到全 AI 驱动的编辑器，这些工具帮助你更快地构建软件。',
  writing: 'AI 写作工具已经改变了内容创作方式。从博客文章到营销文案，这些 AI 助手帮助你更快地产出高质量内容。',
  seo: 'AI SEO 工具将关键词研究、内容优化和竞品分析整合到强大的平台中。',
  design: 'AI 设计工具涵盖从图像生成平台到 AI 增强的专业设计软件。',
  marketing: 'AI 营销工具覆盖从社交媒体定时发布到邮件营销和客户分析等方方面面。',
  devops: 'AI 驱动的 DevOps 工具帮助你完成部署、监控和基础设施管理。',
  productivity: 'AI 效率工具帮助你整理工作、记录时间、管理项目并保持专注。',
  voice: 'AI 语音工具涵盖从文本转语音生成到语音克隆平台。',
  video: 'AI 视频工具是增长最快的类别。从文本生成视频到 AI 驱动的剪辑，应有尽有。',
  analytics: 'AI 数据分析平台帮助你理解数据并做出更好的商业决策。',
  education: 'AI 教育工具让学习更加普及、更加个性化。',
  'customer-service': 'AI 客服工具涵盖从聊天机器人到客服台自动化。',
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c: any) => c.id === slug);
  if (!category) return { title: '分类未找到' };
  return {
    title: `${category.name} AI 工具与软件`,
    description: category.description || `浏览 Hey AI Hub 精选的最佳 ${category.name.toLowerCase()} AI 工具。`,
    openGraph: {
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://heyaihub.com'}/api/og?type=${encodeURIComponent(category.name)}&title=${encodeURIComponent(category.name + ' AI Tools')}`,
          width: 1200,
          height: 630,
          alt: category.name,
        },
      ],
    },
    alternates: {
      canonical: `https://heyaihub.com/category/${slug}`,
    },
  };
}

export default async function ZhCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug as CategoryKey;
  const categories = await getCategories();
  const category = categories.find((c: any) => c.id === slug);
  if (!category) {
    return (
      <div className='min-h-screen flex flex-col'>
        <Header />
        <main className='flex-1 flex items-center justify-center'><p className='text-muted-foreground'>分类未找到</p></main>
        <Footer />
      </div>
    );
  }
  const tools = await getToolsByCategory(slug);
  const guide = categoryGuidesZh[slug];

  return (
    <div className='min-h-screen flex flex-col'>
      <Header />
      <main className='flex-1 max-w-7xl mx-auto px-3 md:px-4 py-5 md:py-8 w-full'>
        <div className='flex items-center justify-between mb-2'>
          <span className='text-xs text-gray-400'>
            <Link href={'/zh/best/' + slug} className='hover:text-primary'>
              {slug === 'voice' || slug === 'video' ? '阅读编辑评测' : '查看排名列表'} -
            </Link>
          </span>
        </div>
        <div className='mb-5 md:mb-8'>
          <h1 className='text-2xl md:text-3xl font-bold mb-2'>{category.icon} {category.name} 分类工具</h1>
          <p className='text-sm md:text-base text-muted-foreground'>{category.description}</p>
        </div>
        <SponsoredSlot />
        <div className='bg-gray-50 rounded-xl p-4 md:p-6 mb-5 md:mb-8 border border-border'>
          <h2 className='font-semibold mb-3 text-base md:text-lg'>关于 {category.name} 工具</h2>
          <p className='text-xs md:text-sm text-foreground leading-relaxed'>{guide}</p>
        </div>
        <div className='flex items-center justify-between mb-3 md:mb-4 text-xs md:text-sm'>
          <span className='text-muted-foreground'>{tools.length} 个工具</span>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5'>
          {tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
        </div>
        <AdInContent />
      </main>
      <Footer />
    </div>
  );
}
