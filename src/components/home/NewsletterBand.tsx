import NewsletterSubscribe from "@/components/NewsletterSubscribe";

export default function NewsletterBand({ isZh }: { isZh: boolean }) {
  return (
    <section className="border-y border-primary/10 bg-primary/[0.04]">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <NewsletterSubscribe
          isZh={isZh}
          title={
            isZh ? "订阅每周 AI 工具简报" : "Get the weekly AI tool digest"
          }
        />
      </div>
    </section>
  );
}
