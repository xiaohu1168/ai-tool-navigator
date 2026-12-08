"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ChevronDown, Moon, Sun, Bookmark } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toLocalePath } from "@/lib/i18n";

interface CategoryItem {
  id: string;
  name: string;
  icon: string;
  href: string;
}

const categories: CategoryItem[] = [
  { id: "coding", name: "Coding", icon: "💻", href: "/category/coding" },
  { id: "writing", name: "Writing", icon: "✍️", href: "/category/writing" },
  { id: "design", name: "Design", icon: "🎨", href: "/category/design" },
  { id: "seo", name: "SEO", icon: "🔍", href: "/category/seo" },
  { id: "marketing", name: "Marketing", icon: "📢", href: "/category/marketing" },
  { id: "devops", name: "DevOps", icon: "⚙️", href: "/category/devops" },
  { id: "productivity", name: "Productivity", icon: "📋", href: "/category/productivity" },
  { id: "voice", name: "Voice", icon: "🎙️", href: "/category/voice" },
  { id: "video", name: "Video", icon: "🎬", href: "/category/video" },
  { id: "analytics", name: "Analytics", icon: "📊", href: "/category/analytics" },
  { id: "education", name: "Education", icon: "📚", href: "/category/education" },
  {
    id: "customer-service",
    name: "Customer Service",
    icon: "🤖",
    href: "/category/customer-service",
  },
];

const zhCategoryNames: Record<string, string> = {
  coding: "编码",
  writing: "写作",
  design: "设计",
  seo: "SEO",
  marketing: "营销",
  devops: "DevOps",
  productivity: "效率",
  voice: "语音",
  video: "视频",
  analytics: "数据分析",
  education: "教育",
  "customer-service": "客服",
};

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  const isZh = pathname.startsWith("/zh");
  const p = (href: string) => (isZh ? `/zh${href}` : href);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const toggleLang = () => {
    const newPath = isZh ? toLocalePath(pathname, "en") : toLocalePath(pathname, "zh");
    router.push(newPath || "/");
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      const basePath = isZh ? "/zh/search" : "/search";
      router.push(`${basePath}?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-lg shadow-sm"
          : "bg-background"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex h-14 items-center gap-3 md:gap-4">
          {/* Logo */}
          <Link
            href={isZh ? "/zh" : "/"}
            className="flex items-center gap-2 flex-shrink-0"
            aria-label="Hey AI Hub Home"
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="text-lg font-bold text-foreground hidden sm:inline">
              Hey AI Hub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 ml-2" aria-label="Main navigation">
            <DropdownMenu>
              <DropdownMenuTrigger>
                <span
                  role="button"
                  tabIndex={0}
                  aria-haspopup="menu"
                  className="group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 font-medium cursor-pointer"
                >
                  {isZh ? "分类" : "Categories"}
                  <ChevronDown className="w-3.5 h-3.5 opacity-50" />
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-[280px] p-2">
                {categories.map((cat) => (
                  <DropdownMenuItem key={cat.id}>
                    <Link href={p(cat.href)} className="flex items-center gap-3 px-2 py-1.5 w-full">
                      <span className="text-lg">{cat.icon}</span>
                      <span className="text-sm">{isZh ? zhCategoryNames[cat.id] || cat.name : cat.name}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href={p("/best/coding")}>
              <Button variant="ghost" size="sm" className="text-sm font-medium">
                {isZh ? "精选" : "Top Picks"}
              </Button>
            </Link>
            <Link href={p("/github")}>
              <Button variant="ghost" size="sm" className="text-sm font-medium">
                {isZh ? "GitHub 榜" : "GitHub"}
              </Button>
            </Link>
            <Link href={p("/blog")}>
              <Button variant="ghost" size="sm" className="text-sm font-medium">
                {isZh ? "博客" : "Blog"}
              </Button>
            </Link>
            <Link href={p("/submit")}>
              <Button variant="ghost" size="sm" className="text-sm font-medium">
                {isZh ? "提交工具" : "Submit Tool"}
              </Button>
            </Link>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 min-w-0 max-w-md mx-auto">
            <div className="relative w-full min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4 pointer-events-none" />
              <Input
                type="text"
                placeholder={isZh ? "搜索 AI 工具..." : "Search AI tools..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 pl-9 pr-4 text-sm bg-muted/50 border-transparent focus:bg-background focus:border-primary/30 min-w-0"
              />
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {/* Language toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLang}
              aria-label={isZh ? "Switch to English" : "切换到中文"}
            >
              {isZh ? "EN" : "中文"}
            </Button>

            {/* Theme toggle — visible on all screen sizes */}
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>

            <Link href={p("/bookmarks")}>
              <Button
                variant="ghost"
                size="sm"
                className="text-sm hidden sm:inline-flex"
                aria-label={isZh ? "我的收藏" : "My Bookmarks"}
              >
                <Bookmark className="w-4 h-4" />
              </Button>
            </Link>

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border py-4 space-y-1 overflow-y-auto max-h-[70vh]">
            {/* Mobile search */}
            <form onSubmit={handleSearch} className="mb-3 px-1">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4 pointer-events-none" />
                <Input
                  type="text"
                  placeholder={isZh ? "搜索 AI 工具..." : "Search AI tools..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 h-10"
                />
              </div>
            </form>

            <Link
              href={p("/best/coding")}
              className="block px-3 py-2 text-sm font-medium rounded-md hover:bg-muted"
              onClick={() => setMobileMenuOpen(false)}
            >
              {isZh ? "精选" : "Top Picks"}
            </Link>
            <Link
              href={p("/github")}
              className="block px-3 py-2 text-sm font-medium rounded-md hover:bg-muted"
              onClick={() => setMobileMenuOpen(false)}
            >
              {isZh ? "GitHub 榜" : "GitHub Rankings"}
            </Link>
            <Link
              href={p("/blog")}
              className="block px-3 py-2 text-sm rounded-md hover:bg-muted"
              onClick={() => setMobileMenuOpen(false)}
            >
              {isZh ? "博客" : "Blog"}
            </Link>
            <Link
              href={p("/submit")}
              className="block px-3 py-2 text-sm rounded-md hover:bg-muted"
              onClick={() => setMobileMenuOpen(false)}
            >
              {isZh ? "提交工具" : "Submit Tool"}
            </Link>

            <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {isZh ? "分类" : "Categories"}
            </div>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={p(cat.href)}
                className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{cat.icon}</span>
                <span>{isZh ? zhCategoryNames[cat.id] || cat.name : cat.name}</span>
              </Link>
            ))}

            <div className="flex items-center gap-2 px-3 pt-3">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
                }
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </Button>
              <span className="text-sm text-muted-foreground">
                {theme === "dark"
                  ? isZh ? "深色模式" : "Dark mode"
                  : isZh ? "浅色模式" : "Light mode"}
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
