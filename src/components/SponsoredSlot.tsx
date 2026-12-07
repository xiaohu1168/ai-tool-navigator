"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * 赞助展示位。
 * 当前 AdSense 尚未通过审批 — 空赞助位会被判为"未完成页面"，
 * 因此默认隐藏（ENABLED = false）。AdSense 通过并收到赞助订单后改为 true。
 */
const ENABLED = false;

export default function SponsoredSlot() {
  if (!ENABLED) return null;

  const pathname = usePathname();
  const isZh = pathname.startsWith("/zh");

  return (
    <div className="mb-6 rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 p-5 text-center">
      <span className="inline-block text-[10px] font-semibold uppercase tracking-wider bg-primary/10 text-primary px-2 py-0.5 rounded-full mb-2">
        {isZh ? "赞助" : "Sponsored"}
      </span>
      <p className="text-sm text-muted-foreground mb-2">
        {isZh ? "你的工具可以出现在这里" : "Your tool can appear here"}
      </p>
      <a
        href={isZh ? "/zh/contact" : "/contact"}
        className="text-xs font-medium text-primary hover:underline"
      >
        {isZh ? "联系我们获取广告位 →" : "Get in touch →"}
      </a>
    </div>
  );
}
