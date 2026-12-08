"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { X, Globe } from "lucide-react";

interface FooterLink {
  label: string;
  labelZh: string;
  href: string;
}

interface FooterSection {
  title: string;
  titleZh: string;
  links: FooterLink[];
}

const sections: FooterSection[] = [
  {
    title: "Top Picks",
    titleZh: "精选工具",
    links: [
      { label: "Best Coding Tools", labelZh: "最佳编码工具", href: "/best/coding" },
      { label: "Best Writing Tools", labelZh: "最佳写作工具", href: "/best/writing" },
      { label: "Best Design Tools", labelZh: "最佳设计工具", href: "/best/design" },
      { label: "Best SEO Tools", labelZh: "最佳 SEO 工具", href: "/best/seo" },
      { label: "Best Marketing Tools", labelZh: "最佳营销工具", href: "/best/marketing" },
    ],
  },
  {
    title: "Categories",
    titleZh: "工具分类",
    links: [
      { label: "Coding", labelZh: "编码", href: "/category/coding" },
      { label: "Writing", labelZh: "写作", href: "/category/writing" },
      { label: "Design", labelZh: "设计", href: "/category/design" },
      { label: "SEO", labelZh: "SEO", href: "/category/seo" },
      { label: "Marketing", labelZh: "营销", href: "/category/marketing" },
      { label: "DevOps", labelZh: "DevOps", href: "/category/devops" },
      { label: "Productivity", labelZh: "效率", href: "/category/productivity" },
      { label: "Video", labelZh: "视频", href: "/category/video" },
    ],
  },
  {
    title: "Resources",
    titleZh: "资源",
    links: [
      { label: "GitHub Rankings", labelZh: "GitHub 开源榜", href: "/github" },
      { label: "Blog", labelZh: "博客", href: "/blog" },
      { label: "FAQ", labelZh: "常见问题", href: "/faq" },
      { label: "Submit a Tool", labelZh: "提交工具", href: "/submit" },
      { label: "Editorial Policy", labelZh: "编辑政策", href: "/editorial" },
    ],
  },
  {
    title: "Company",
    titleZh: "公司",
    links: [
      { label: "About Us", labelZh: "关于我们", href: "/about" },
      { label: "Contact", labelZh: "联系我们", href: "/contact" },
      { label: "Privacy Policy", labelZh: "隐私政策", href: "/privacy" },
      { label: "Terms of Service", labelZh: "服务条款", href: "/terms" },
    ],
  },
];

const socialLinks = [
  { icon: X, href: "https://twitter.com/heyaihub", label: "X (Twitter)", labelZh: "X (推特)" },
  { icon: Globe, href: "/", label: "Website", labelZh: "官网" },
];

export default function Footer() {
  const pathname = usePathname();
  const isZh = pathname.startsWith("/zh");

  const prefixHref = (href: string) => {
    if (href.startsWith("/sitemap")) return href;
    return isZh ? `/zh${href}` : href;
  };

  return (
    <footer className="border-t border-border bg-muted/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Link Sections */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 md:py-16">
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-sm text-foreground mb-4">
                {isZh ? section.titleZh : section.title}
              </h3>
              <ul className="space-y-2.5" role="list">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={prefixHref(link.href)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {isZh ? link.labelZh : link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-xs">H</span>
            </div>
            <span className="text-sm font-semibold">Hey AI Hub</span>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label, labelZh }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={isZh ? labelZh : label}
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link href="/sitemap.xml" className="hover:text-foreground transition-colors">
              {isZh ? "站点地图" : "Sitemap"}
            </Link>
            <span>
              © {new Date().getFullYear()} Hey AI Hub. {isZh ? "保留所有权利。" : "All rights reserved."}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
