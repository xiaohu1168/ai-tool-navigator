import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: { title: string; description: string } = {
  title: "关于 Hey AI Hub — 精选 AI 工具目录",
  description: "了解 Hey AI Hub 如何人工评测、筛选并为你呈现最实用的 AI 工具。",
};

export default function AboutZhPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">关于 Hey AI Hub</h1>
        <div className="space-y-6 text-foreground leading-relaxed">
          <p>Hey AI Hub 是面向开发者、创作者和企业精选的优质 AI 软件工具目录。我们相信，找到合适的 AI 工具不应需要逐一试用数十个平台。</p>
          <p>我们人工审核目录中的每一个工具，并基于实际使用体验提供真实的评价。团队在将工具加入目录之前，会从易用性、功能质量、性价比和隐私保护等方面对其进行测试。</p>
          <p>我们成立于 2026 年，使命是帮助独立开发者和创作者社群在快速成长的 AI 工具生态中找到方向。我们关注那些真正提升效率的工具，而不是噱头或炒作。</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">我们如何评分</h2>
          <p>每个工具都会根据我们的评估标准获得 1 到 5 的评分：功能（30%）、易用性（25%）、性价比（25%）以及隐私安全（20%）。当工具发布重大新版本时，我们会更新其评分。</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">我们的承诺</h2>
          <p>我们坚持编辑独立性。虽然我们可能通过联盟链接获得佣金，但这绝不影响我们的评测或评分。工具在目录中的位置取决于质量，而非赞助。</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
