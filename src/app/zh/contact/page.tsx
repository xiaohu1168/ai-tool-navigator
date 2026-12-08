import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '联系我们 — Hey AI Hub',
  description: '联系我们：问题、建议或商务合作。',
};

export default function ZhContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">联系我们</h1>
        <div className="space-y-6 text-foreground">
          <p>有任何问题、建议，或想讨论合作？我们期待听到您的声音。</p>
          <div className="bg-muted/30 rounded-xl p-6 border border-border">
            <h2 className="font-semibold mb-3">邮箱</h2>
            <a href="mailto:wangxiaoping618@gmail.com" className="text-blue-600">wangxiaoping618@gmail.com</a>
          </div>
          <div className="bg-muted/30 rounded-xl p-6 border border-border">
            <h2 className="font-semibold mb-3">社交媒体</h2>
            <p className="text-sm text-muted-foreground">在 Twitter/X 上关注我们，获取每日 AI 工具推荐。</p>
          </div>
          <div className="bg-muted/30 rounded-xl p-6 border border-border">
            <h2 className="font-semibold mb-3">商务合作</h2>
            <p className="text-sm text-muted-foreground">如有关广告、赞助或合作机会，请发送主题行为"合作咨询"的邮件联系我们。</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
