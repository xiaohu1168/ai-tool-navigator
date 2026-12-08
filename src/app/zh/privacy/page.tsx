import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '隐私政策 — Hey AI Hub',
  description: 'Hey AI Hub 的隐私政策：我们收集哪些数据、如何使用 Cookie 与第三方服务。',
};

export default function ZhPrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">隐私政策</h1>
        <p className="text-sm text-muted-foreground mb-6">最后更新：2026 年 6 月 8 日</p>
        <div className="space-y-6 text-foreground text-sm leading-relaxed">
          <p>Hey AI Hub（以下简称"我们"、"我们的"或"我方"）运营 heyaihub.com 网站。本页面向您说明我们在您使用本服务时，对个人数据的收集、使用和披露政策。</p>

          <h2 className="text-xl font-semibold text-foreground">我们收集的信息</h2>
          <p>浏览本网站无需用户注册。您使用本网站时，我们可能会收集以下信息：</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>不可识别个人身份的信息</strong> — 服务器日志数据，包括您的 IP 地址、浏览器类型、操作系统、来源网址和访问的页面。这些数据用于分析流量并改进网站性能。</li>
            <li><strong>分析数据</strong> — 我们使用 Google Analytics 追踪访客与网站的互动情况（浏览页面、停留时长、搜索关键词）。Google Analytics 会设置其自身的 Cookie 以识别您的浏览器或设备。</li>
            <li><strong>广告数据</strong> — 我们展示由 Google AdSense 投放的广告。AdSense 可能会设置 Cookie（包括 DoubleClick Cookie（DRT）），以便向您投放相关广告。Google 对此类 Cookie 的使用受其自身的隐私政策约束（google.com/policies/privacy）。</li>
            <li><strong>用户提交内容</strong> — 如果您通过我们的表单提交工具，我们会存储您提供的工具名称、网址、描述、分类和标签；您可以选择填写邮箱（仅用于就该提交与您联系）。为防止垃圾提交和滥用，我们还会记录基础技术数据（IP 地址、浏览器 User-Agent 和来源页面）。提交内容将留存待编辑团队审核后才予以发布。</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground">Cookie</h2>
          <p>Cookie 是放置在您设备上的小文件，用于帮助网站运行并收集统计数据。</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>严格必要的 Cookie</strong> — 网站运行所必需（例如会话状态、同意偏好设置），无法被禁用。</li>
            <li><strong>性能类 Cookie</strong> — Google Analytics 的 Cookie，用于识别您是否曾访问过本站，使我们能够衡量独立访客数量与流量来源。您可以通过我们的同意横幅或浏览器设置禁用此类 Cookie。</li>
            <li><strong>广告类 Cookie</strong> — Google AdSense 及其合作方（包括 DoubleClick 广告网络）使用 Cookie，根据您此前访问本站及其他网站的情况投放广告。您可以访问 <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="underline">adssettings.google.com</a> 或网络广告倡议（NAI）的退出页面，选择退出 Google 个性化广告。</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground">第三方服务</h2>
          <p>我们的网站包含指向第三方网站的链接，并在使用分析服务和广告服务时使用第三方服务。我们不对这些外部网站的隐私做法负责。我们可能使用的服务包括：</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Google AdSense / DoubleClick</strong> — 广告投放。其 Cookie 政策见 <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer" className="underline">policies.google.com/technologies/cookies</a>。</li>
            <li><strong>Google Analytics</strong> — 流量分析。其 Cookie 政策见 <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer" className="underline">policies.google.com/technologies/cookies</a>。</li>
            <li><strong>联盟计划</strong> — 部分工具链接指向合作联盟计划（例如 Impact、PartnerStack、ImpactRadius）。这些计划可能会在其自身域名上设置追踪 Cookie。我们对联盟关系的披露见相应工具页面。</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground">联盟关系披露</h2>
          <p>本网站的部分链接为联盟链接。也就是说，如果您点击并成功购买，我们可能会获得佣金，而您无需支付额外费用。这不会影响我们对工具的评测、排名或编辑决策。我们会在存在联盟关系的每个工具页面旁做出披露。</p>

          <h2 className="text-xl font-semibold text-foreground">儿童隐私保护</h2>
          <p>本网站不面向 13 岁以下儿童（欧盟/英国为 16 岁以下）。我们不会故意收集儿童的个人信息。如果您认为某位儿童向我们提供了个人信息，请联系我们，我们将尽快予以删除。</p>

          <h2 className="text-xl font-semibold text-foreground">数据保留与安全性</h2>
          <p>我们保留服务器日志数据最长 12 个月用于分析。已发布的提交内容成为公开目录的一部分。我们采用行业标准措施（HTTPS、访问控制）保护传输中和静态存储的数据。</p>

          <h2 className="text-xl font-semibold text-foreground">GDPR 与 CCPA</h2>
          <p>欧盟（GDPR）、英国（UK GDPR）和加利福尼亚州（CCPA）的用户享有以下特定权利：</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>访问权</strong> — 索取我们所持有的您的个人数据副本。</li>
            <li><strong>删除权</strong> — 要求删除您的个人数据。</li>
            <li><strong>反对权</strong> — 反对对您的数据进行处理（例如通过我们的同意横幅禁用 AdSense/Analytics 的 Cookie）。</li>
            <li><strong>数据可携权</strong> — 索取可移植格式的个人数据副本。</li>
          </ul>
          <p>如需行使上述任何权利或提出隐私相关问题，请致信 <a href="mailto:wangxiaoping618@gmail.com" className="underline">wangxiaoping618@gmail.com</a>。我们将在 30 日内回复。</p>

          <h2 className="text-xl font-semibold text-foreground">本政策的变更</h2>
          <p>我们可能会不时更新本政策。变更将在本页面发布，并更新"最后更新"日期。在变更后继续使用本网站即视为您接受新的政策。</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
