import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
        <div className="space-y-6 text-foreground">
          <p>Have a question, suggestion, or want to discuss a partnership? We&#39;d love to hear from you.</p>
          <div className="bg-muted/30 rounded-xl p-6 border border-border">
            <h2 className="font-semibold mb-3">Email</h2>
            <a href="mailto:wangxiaoping618@gmail.com" className="text-blue-600">wangxiaoping618@gmail.com</a>
          </div>
          <div className="bg-muted/30 rounded-xl p-6 border border-border">
            <h2 className="font-semibold mb-3">Social</h2>
            <p className="text-sm text-muted-foreground">Follow us on Twitter/X for daily AI tool recommendations.</p>
          </div>
          <div className="bg-muted/30 rounded-xl p-6 border border-border">
            <h2 className="font-semibold mb-3">Business Inquiries</h2>
            <p className="text-sm text-muted-foreground">For advertising, sponsorship, or partnership opportunities, email us with the subject line &quot;Partnership Inquiry&quot;.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}