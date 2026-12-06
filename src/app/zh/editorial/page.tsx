import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '编辑政策 — Hey AI Hub',
  description: 'Hey AI Hub 的编辑政策：评测流程、评分体系与广告政策。',
};

export default function ZhEditorialPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">编辑政策</h1>
        <div className="space-y-6 text-foreground text-sm leading-relaxed">
          <p>Hey AI Hub 致力于对 AI 软件工具进行诚实、无偏见且全面的评测。</p>
          <h2 className="text-xl font-semibold text-foreground">评测流程</h2>
          <p>每个工具都会经过人工审核。我们的团队在收录前会测试其功能、易用性、价格和隐私表现。</p>
          <h2 className="text-xl font-semibold text-foreground">评分体系</h2>
          <p>工具按以下标准评分 1-5 分：功能（30%）、易用性（25%）、性价比（25%）和隐私（20%）。工具发布重大版本时，评分会随之更新。</p>
          <h2 className="text-xl font-semibold text-foreground">广告政策</h2>
          <p>广告不影响排名或评测。编辑推荐工具纯按质量选出，而非按广告投放金额。所有推荐位均会明确标注。</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
