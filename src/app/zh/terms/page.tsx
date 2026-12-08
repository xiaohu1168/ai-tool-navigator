import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '服务条款 — Hey AI Hub',
  description: 'Hey AI Hub 服务条款：网站使用规则、内容知识产权、联盟链接与责任限制。',
};

export default function ZhTermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">服务条款</h1>
        <p className="text-sm text-muted-foreground mb-6">最后更新：2026 年 6 月 8 日</p>
        <div className="space-y-6 text-foreground text-sm leading-relaxed">
          <p>您访问并使用 Hey AI Hub（以下简称"本网站"），即表示您接受并同意受本服务条款（以下简称"本条款"）的约束。如您不同意，请勿使用本网站。本条款同样适用于我们提供的任何子页面、信息流及相关服务。</p>

          <h2 className="text-xl font-semibold text-foreground">1. 接受条款</h2>
          <p>访问或使用本网站，即表示您同意本条款及我们的<a href="/zh/privacy" className="underline">隐私政策</a>。如您代表某组织使用本网站，即确认您有权将该组织约束于本条款。</p>

          <h2 className="text-xl font-semibold text-foreground">2. 网站的使用</h2>
          <p>您可以将本网站用于合法的非商业个人或组织用途。您同意不得：</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>出于构建竞争性工具目录的目的，批量抓取、爬取或复制本网站。</li>
            <li>通过我们的提交表单发布、提交或传输任何虚假、诽谤性内容或违法内容。</li>
            <li>尝试未经授权的访问本网站、其数据或其后台系统。</li>
            <li>使用自动化工具提交重复、垃圾或低质量的工具列表。</li>
            <li>干扰或破坏本网站的正常运营。</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground">3. 内容与知识产权</h2>
          <p>目录结构、编辑文本、评测、对比内容以及网站设计均归 Hey AI Hub 所有，受版权保护。工具名称、标志和商标归其各自所有人所有。我们展示第三方工具名称和标志仅为信息和识别目的；相关商标的所有权利仍归其所有人所有。</p>

          <h2 className="text-xl font-semibold text-foreground">4. 工具列表、准确性与免责</h2>
          <p>工具列表、描述、价格及评分仅供信息参考，按"原样"提供。我们力求准确，但不独立核实每一个列表项，并就不论明示或默示的任何工具信息的完整性、准确性、可靠性或适用性不作任何陈述或保证。您在订购或购买任何工具前，有责任自行独立评估。除非明确说明，本网站不对任何特定工具进行背书、推荐或赞助。</p>

          <h2 className="text-xl font-semibold text-foreground">5. 联盟链接与广告</h2>
          <p>本网站的部分链接为联盟链接。您点击并完成购买或以其他方式符合条件时，我们可能会获得佣金，而您无需支付额外费用。这可能包括参与 Impact、PartnerStack 及其他联盟网络的项目。我们通过 Google AdSense 及类似广告网络在本网站展示广告；这些广告并非我们的内容。联盟链接的存在不会影响我们的编辑排名或评测。</p>

          <h2 className="text-xl font-semibold text-foreground">6. 用户提交内容</h2>
          <p>如您通过我们的提交表单提交工具，即授予我们一项非排他性的、永久的、全球范围的、免版税的许可，以编辑目的在本网站上展示您提供的工具名称、网址和描述。提交内容须经审核；我们有权不经通知拒绝、编辑或删除任何提交。提交即表示您声明您有权提供该等信息，且该等信息不虚假、不具误导性。</p>

          <h2 className="text-xl font-semibold text-foreground">7. 第三方链接</h2>
          <p>本网站包含指向第三方网站的链接。这些链接仅为方便起见提供；我们对其内容、隐私做法或可用性不承担责任。您使用任何第三方网站的风险自负。</p>

          <h2 className="text-xl font-semibold text-foreground">8. 责任限制</h2>
          <p>在法律允许的最大范围内，Hey AI Hub 及其运营者、关联方、许可方和供应商不对因您使用本网站、依赖其内容或本网站的任何故障而产生的任何间接、附带、特殊、后果性或惩罚性损害，或任何利润、收入、数据或商誉损失承担责任。就任何索赔，我们的累计总责任不超过 100 美元或您为访问本网站在索赔前 12 个月内向我们支付金额中的较高者（由于本网站免费，通常为 0 美元）。</p>

          <h2 className="text-xl font-semibold text-foreground">9. 赔偿</h2>
          <p>您同意就下列情形引起或相关的任何及所有索赔、损害、费用及成本（包括合理的律师费），赔偿、抗辩并豁免 Hey AI Hub 及其高管、董事、员工和代理人：(a) 您对本网站的使用；(b) 您对本条款的违反；或 (c) 您提交的任何虚假、违法或侵犯第三方权利的内容。</p>

          <h2 className="text-xl font-semibold text-foreground">10. 本网站与本条款的变更</h2>
          <p>我们可在任何时候不经通知修改本网站、其内容或本条款。在变更之后继续使用本网站即表示您接受新的条款。如您不同意某项变更，您应停止使用本网站。</p>

          <h2 className="text-xl font-semibold text-foreground">11. 管辖法律与争议解决</h2>
          <p>本条款受美国法律管辖，不考虑法律冲突原则。因本条款或您对本网站的使用引起的任何争议，应通过具有约束力的仲裁解决；但任一方均可在小额法庭提起个人诉讼。您同意任何个人诉讼（包括小额法庭诉讼）须在索赔产生之日起一年内提起。</p>

          <h2 className="text-xl font-semibold text-foreground">12. 可分割性</h2>
          <p>如本条款任何条款被认定不可执行，该条款将在最小必要范围内进行修改使其可执行，其余条款继续完全有效。</p>

          <h2 className="text-xl font-semibold text-foreground">13. 联系我们</h2>
          <p>关于本条款的问题，可发送至 <a href="mailto:wangxiaoping618@gmail.com" className="underline">wangxiaoping618@gmail.com</a>。</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
