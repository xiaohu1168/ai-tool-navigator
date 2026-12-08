import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
        <p className="text-sm text-muted-foreground mb-6">Last updated: June 8, 2026</p>
        <div className="space-y-6 text-foreground text-sm leading-relaxed">
          <p>By accessing and using Hey AI Hub (the &quot;Site&quot;), you accept and agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree, do not use the Site. These Terms also apply to any subpages, feeds, or related services we make available.</p>

          <h2 className="text-xl font-semibold text-foreground">1. Acceptance of Terms</h2>
          <p>By accessing or using this Site, you agree to these Terms and our <a href="/privacy" className="underline">Privacy Policy</a>. If you are using the Site on behalf of an organization, you confirm that you have authority to bind that organization to these Terms.</p>

          <h2 className="text-xl font-semibold text-foreground">2. Use of the Site</h2>
          <p>You may use the Site for lawful, non-commercial personal or organizational purposes. You agree not to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Scrape, crawl, or copy the Site in bulk for the purpose of building a competing directory.</li>
            <li>Post, submit, or transmit any false, defamatory, or unlawful content through our submission form.</li>
            <li>Attempt to gain unauthorized access to the Site, its data, or its backend systems.</li>
            <li>Use automated tools to submit duplicate, spam, or low-quality tool listings.</li>
            <li>Interfere with or disrupt the Site&apos;s normal operation.</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground">3. Content and Intellectual Property</h2>
          <p>The directory structure, editorial text, reviews, comparisons, and site design are the property of Hey AI Hub and are protected by copyright. Tool names, logos, and trademarks belong to their respective owners. We display third-party tool names and logos for informational and identification purposes only; all rights in those marks remain with their owners.</p>

          <h2 className="text-xl font-semibold text-foreground">4. Tool Listings, Accuracy, and No Warranty</h2>
          <p>Tool listings, descriptions, pricing, and ratings are provided &quot;as is&quot; for informational purposes. While we strive for accuracy, we do not independently verify every listing and make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, or fitness of any tool information. You are responsible for independently evaluating any tool before subscribing to or purchasing it. The Site does not endorse, recommend, or sponsor any specific tool unless explicitly stated.</p>

          <h2 className="text-xl font-semibold text-foreground">5. Affiliate Links and Advertising</h2>
          <p>Some links on this Site are affiliate links. When you click through and make a purchase or qualify in another way, we may earn a commission at no additional cost to you. This may include participation in programs such as Impact, PartnerStack, and other networks. We display ads on the Site through Google AdSense and similar ad networks; those ads are not content from us. The presence of an affiliate link does not influence our editorial rankings or reviews.</p>

          <h2 className="text-xl font-semibold text-foreground">6. Submissions</h2>
          <p>If you submit a tool through our submission form, you grant us a non-exclusive, perpetual, worldwide, royalty-free license to display the tool name, URL, and description you provide on the Site for editorial purposes. Submissions are subject to review; we may reject, edit, or remove any submission without notice. By submitting, you represent that you have the right to provide the information and that it is not false or misleading.</p>

          <h2 className="text-xl font-semibold text-foreground">7. Third-Party Links</h2>
          <p>The Site contains links to third-party websites. These links are provided for convenience; we are not responsible for their content, privacy practices, or availability. Your use of any third-party site is at your own risk.</p>

          <h2 className="text-xl font-semibold text-foreground">8. Limitation of Liability</h2>
          <p>To the maximum extent permitted by law, Hey AI Hub and its operators, affiliates, licensors, and suppliers shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, revenue, data, or goodwill, arising out of or related to your use of the Site, reliance on its content, or any failure of the Site. Our total aggregate liability for any claim shall not exceed the greater of $100 or the amount you paid us for access to the Site in the 12 months prior to the claim (which is typically $0, since the Site is free).</p>

          <h2 className="text-xl font-semibold text-foreground">9. Indemnification</h2>
          <p>You agree to indemnify, defend, and hold harmless Hey AI Hub and its officers, directors, employees, and agents from and against any and all claims, damages, expenses, and costs (including reasonable attorneys&apos; fees) arising out of or related to (a) your use of the Site, (b) your violation of these Terms, or (c) any submission you make that is false, unlawful, or infringes on another party&apos;s rights.</p>

          <h2 className="text-xl font-semibold text-foreground">10. Changes to the Site and These Terms</h2>
          <p>We may modify the Site, its content, or these Terms at any time without notice. Continued use of the Site after changes constitutes acceptance of the new Terms. If you disagree with a change, you may stop using the Site.</p>

          <h2 className="text-xl font-semibold text-foreground">11. Governing Law and Disputes</h2>
          <p>These Terms are governed by the laws of the United States without regard to conflict-of-law principles. Any dispute arising out of these Terms or your use of the Site shall be resolved by binding arbitration, except that either party may bring an individual action in small claims court. You agree that any individual action (including small claims) must be brought within one year of the claim arising.</p>

          <h2 className="text-xl font-semibold text-foreground">12. Severability</h2>
          <p>If any provision of these Terms is held to be unenforceable, that provision will be modified to the minimum extent necessary to make it enforceable, and the remaining provisions will continue in full effect.</p>

          <h2 className="text-xl font-semibold text-foreground">13. Contact</h2>
          <p>Questions about these Terms can be sent to <a href="mailto:wangxiaoping618@gmail.com" className="underline">wangxiaoping618@gmail.com</a>.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
