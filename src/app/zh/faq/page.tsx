import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "常见问题 — Hey AI Hub",
  description: "关于 Hey AI Hub 的一切：工具评选方式、评分标准、联盟链接与联系我们。",
};

const faqsZh = [
  {
    q: "Hey AI Hub 是什么？",
    a: "Hey AI Hub 是一个精选的 AI 工具目录，覆盖开发者和创作者最常用的 AI 软件。我们人工测试并评估每一个工具，帮助你找到最适合工作流的解决方案。",
  },
  {
    q: "你们如何评选和评分工具？",
    a: "每个工具经过我们团队的真实测试。评分标准：功能 30%、易用性 25%、性价比 25%、隐私安全 20%。评分 1-5 分，工具发布重大更新时我们会重新评估。",
  },
  {
    q: "评测会受广告影响吗？",
    a: "不会。广告和赞助不影响我们的评分和排名。“编辑推荐”纯按质量选出。我们保持完全的编辑独立性。",
  },
  {
    q: "免费的 AI 工具值得使用吗？",
    a: "绝对值得！许多 AI 工具提供免费套餐，功能相当实用。我们在列表中清晰标注了免费、免费增值和付费工具。",
  },
  {
    q: "你们多久更新一次目录？",
    a: "我们每周添加新工具，现有工具在发布重大更新或价格变动时重新评估。",
  },
  {
    q: "我可以提交工具吗？",
    a: "可以！使用“提交工具”表单推荐，编辑团队评估后符合条件的会加入目录。",
  },
  {
    q: "你们提供联盟链接吗？",
    a: "有，部分链接是联盟链接。点击并购买我们可能获得佣金，这绝不影响评分和排名。",
  },
  {
    q: "你们覆盖哪些分类？",
    a: "12 个分类：编码、写作、SEO、DevOps、设计、营销、效率、语音、视频、分析、教育、客服。",
  },
  {
    q: "如何联系你们？",
    a: "邮件联系：wangxiaoping618@gmail.com，处理问题、建议或合作咨询。",
  },
];

export default function ZhFaqPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4">常见问题</h1>
        <p className="text-muted-foreground mb-8">关于 Hey AI Hub 你需要了解的一切。</p>
        <div className="space-y-4">
          {faqsZh.map((item, i) => (
            <details
              key={i}
              className="bg-white rounded-xl border border-border p-5 group open:bg-muted/30 transition-colors"
            >
              <summary className="font-semibold cursor-pointer text-foreground">{item.q}</summary>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
