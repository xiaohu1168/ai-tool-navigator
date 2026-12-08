import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-6">Last updated: June 8, 2026</p>
        <div className="space-y-6 text-foreground text-sm leading-relaxed">
          <p>Hey AI Hub (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) operates the heyaihub.com website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service.</p>

          <h2 className="text-xl font-semibold text-foreground">Information We Collect</h2>
          <p>We do not require user registration to browse this site. When you use our site we may collect the following information:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Non-personally identifiable information</strong> — server log data including your IP address, browser type, operating system, referring URLs, and pages visited. This data is used to understand traffic and improve site performance.</li>
            <li><strong>Analytics data</strong> — we use Google Analytics to track how visitors interact with the site (pages viewed, time on site, search queries). Google Analytics sets its own cookies to recognize your browser or device.</li>
            <li><strong>Advertising data</strong> — we display ads served by Google AdSense. AdSense may set cookies, including a DoubleClick cookie (DRT), to serve ads relevant to you. Google's use of these cookies is governed by Google's own privacy policy (google.com/policies/privacy).</li>
            <li><strong>Submissions</strong> — if you submit a tool via our form, we store the tool name, URL, description, category, and tags you provide, plus an optional email address if you choose to include one (used only to contact you about the submission). We also record basic technical data — IP address, browser user agent, and referring page — to prevent spam and abuse. Submissions are held for editorial review before publication.</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground">Cookies</h2>
          <p>Cookies are small files placed on your device to help the site function and to collect statistics.</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Strictly necessary cookies</strong> — required for the site to function (e.g. session state, consent preferences). These cannot be disabled.</li>
            <li><strong>Performance cookies</strong> — Google Analytics cookies that remember that you have visited before, allowing us to measure unique visitors and traffic sources. You can disable these through our consent banner or your browser settings.</li>
            <li><strong>Advertising cookies</strong> — Google AdSense and its partners (including the DoubleClick ad network) use cookies to serve ads based on your prior visits to this and other sites. You can opt out of personalized Google advertising at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="underline">adssettings.google.com</a> or the Network Advertising Initiative opt-out page.</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground">Third-Party Services</h2>
          <p>Our website contains links to third-party websites and uses third-party services for analytics and advertising. We are not responsible for the privacy practices of these external sites. The services we may use:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Google AdSense / DoubleClick</strong> — ad serving. Their cookie policies are available at <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer" className="underline">policies.google.com/technologies/cookies</a>.</li>
            <li><strong>Google Analytics</strong> — traffic analytics. Their cookie policies are available at <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer" className="underline">policies.google.com/technologies/cookies</a>.</li>
            <li><strong>Affiliate programs</strong> — some tools link to partner affiliate programs (e.g. Impact, PartnerStack, ImpactRadius). Those programs may set their own tracking cookies on their own domains. Our disclosure of affiliate relationships appears on each relevant tool page.</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground">Affiliate Disclosure</h2>
          <p>Some links on our website are affiliate links. This means if you click through and make a purchase, we may earn a commission at no additional cost to you. This does not influence our tool reviews, rankings, or editorial decisions. We disclose affiliate relationships next to each tool page where they exist.</p>

          <h2 className="text-xl font-semibold text-foreground">Children&apos;s Privacy</h2>
          <p>Our site is not directed at children under 13 (or 16 in the EU/UK). We do not knowingly collect personal information from children. If you believe a child has provided us personal information, contact us and we will delete it promptly.</p>

          <h2 className="text-xl font-semibold text-foreground">Data Retention & Security</h2>
          <p>We retain server log data for up to 12 months for analytics. Submissions that are published become part of the public directory. We use industry-standard measures (HTTPS, access controls) to protect data in transit and at rest.</p>

          <h2 className="text-xl font-semibold text-foreground">GDPR &amp; CCPA</h2>
          <p>Users in the EU (GDPR), the UK (UK GDPR), and California (CCPA) have specific rights:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Right to access</strong> — request a copy of personal data we hold about you.</li>
            <li><strong>Right to erasure</strong> — request deletion of personal data.</li>
            <li><strong>Right to object</strong> — object to processing (e.g. disable AdSense/Analytics cookies via our consent banner).</li>
            <li><strong>Data portability</strong> — request a portable copy of your data.</li>
          </ul>
          <p>To exercise any of these rights, or to ask any privacy question, email <a href="mailto:wangxiaoping618@gmail.com" className="underline">wangxiaoping618@gmail.com</a>. We respond within 30 days.</p>

          <h2 className="text-xl font-semibold text-foreground">Changes to This Policy</h2>
          <p>We may update this policy from time to time. Changes will be posted on this page with an updated &quot;Last updated&quot; date. Continued use of the site after changes constitutes acceptance of the new policy.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
