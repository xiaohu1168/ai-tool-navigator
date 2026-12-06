export type Locale = "en" | "zh";

export const DEFAULT_LOCALE: Locale = "en";

export const locales: Locale[] = ["en", "zh"];

export interface LocaleTexts {
  [key: string]: string;
}

const en: LocaleTexts = {
  "nav.categories": "Categories",
  "nav.topPicks": "Top Picks",
  "nav.blog": "Blog",
  "nav.submit": "Submit Tool",
  "nav.signIn": "Sign In",
  "nav.getStarted": "Get Started",
  "nav.searchPlaceholder": "Search AI tools...",
  "hero.badge": "Curated directory of the best AI tools",
  "hero.title": "Find the Perfect",
  "hero.titleAccent": "AI Tool",
  "hero.titleSuffix": "for Your Workflow",
  "hero.subtitle": "Discover, compare, and choose the best AI tools for coding, writing, design, SEO, and more.",
  "hero.cta": "Browse All Tools",
  "hero.popular": "Popular:",
  "section.topPicks": "Top Picks by Category",
  "section.topPicksSub": "Browse tools by your workflow",
  "section.viewAll": "View all",
  "section.featured": "Featured Tools",
  "section.featuredSub": "Hand-picked by our editors",
  "section.latest": "Latest Additions",
  "section.latestSub": "Recently added to the directory",
  "section.blog": "From Our Blog",
  "section.blogSub": "Insights and comparisons",
  "section.readMore": "Read more",
  "section.faq": "Frequently Asked Questions",
  "section.faqSub": "Everything you need to know",
  "footer.topPicks": "Top Picks",
  "footer.categories": "Categories",
  "footer.resources": "Resources",
  "footer.company": "Company",
  "footer.about": "About Us",
  "footer.contact": "Contact",
  "footer.privacy": "Privacy Policy",
  "footer.terms": "Terms of Service",
  "footer.faq": "FAQ",
  "footer.submit": "Submit a Tool",
  "footer.editorial": "Editorial Policy",
  "footer.blog": "Blog",
  "footer.sitemap": "Sitemap",
  "consent.title": "Cookie & Ad Preferences",
  "consent.body": "We use cookies and ad tracking to support this site and improve your experience.",
  "consent.accept": "Accept",
  "consent.decline": "Decline",
  "lang.switch": "中文",
  "lang.switchEn": "English",
};

const zh: LocaleTexts = {
  "nav.categories": "分类",
  "nav.topPicks": "精选",
  "nav.blog": "博客",
  "nav.submit": "提交工具",
  "nav.signIn": "登录",
  "nav.getStarted": "立即开始",
  "nav.searchPlaceholder": "搜索 AI 工具...",
  "hero.badge": "精选 AI 工具目录",
  "hero.title": "找到最合适的",
  "hero.titleAccent": "AI 工具",
  "hero.titleSuffix": "助力你的工作流",
  "hero.subtitle": "发现、比较并选择最适合编码、写作、设计、SEO 等领域的 AI 工具。",
  "hero.cta": "浏览全部工具",
  "hero.popular": "热门：",
  "section.topPicks": "分类精选",
  "section.topPicksSub": "按工作流浏览工具",
  "section.viewAll": "查看全部",
  "section.featured": "编辑推荐",
  "section.featuredSub": "由编辑团队人工挑选",
  "section.latest": "最新收录",
  "section.latestSub": "最近加入目录的工具",
  "section.blog": "来自博客",
  "section.blogSub": "深度洞察与对比评测",
  "section.readMore": "阅读全文",
  "section.faq": "常见问题",
  "section.faqSub": "你需要了解的一切",
  "footer.topPicks": "精选工具",
  "footer.categories": "工具分类",
  "footer.resources": "资源",
  "footer.company": "公司",
  "footer.about": "关于我们",
  "footer.contact": "联系我们",
  "footer.privacy": "隐私政策",
  "footer.terms": "服务条款",
  "footer.faq": "常见问题",
  "footer.submit": "提交工具",
  "footer.editorial": "编辑政策",
  "footer.blog": "博客",
  "footer.sitemap": "站点地图",
  "consent.title": "Cookie 与广告偏好",
  "consent.body": "我们使用 Cookie 和广告追踪来支持本站运营并改善体验。",
  "consent.accept": "同意",
  "consent.decline": "拒绝",
  "lang.switch": "English",
  "lang.switchEn": "中文",
};

const dictionaries: Record<Locale, LocaleTexts> = { en, zh };

export function t(locale: Locale, key: string): string {
  return dictionaries[locale][key] ?? dictionaries[DEFAULT_LOCALE][key] ?? key;
}

export function getDict(locale: Locale): LocaleTexts {
  return dictionaries[locale];
}

/**
 * Convert an EN path to its ZH counterpart (or vice versa).
 * /tools/cursor → /zh/tools/cursor
 * /zh/tools/cursor → /tools/cursor
 */
export function toLocalePath(path: string, locale: Locale): string {
  if (locale === "zh") {
    // strip existing /zh prefix, add /zh
    const clean = path.startsWith("/zh") ? path.slice(3) : path;
    return clean === "/" ? "/zh" : `/zh${clean}`;
  } else {
    // strip /zh prefix
    return path.startsWith("/zh") ? (path.slice(3) || "/") : path;
  }
}
