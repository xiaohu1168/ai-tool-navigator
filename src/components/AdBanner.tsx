"use client";

import { useEffect, useRef, useState } from "react";
import { ADSENSE_PUB_ID, ADSENSE_AD_SLOT, isAdSenseEnabled } from "@/lib/adsense";

interface AdSlotProps {
  className?: string;
  adFormat?: string;
  adLayoutKey?: string;
  adSlot?: string;
  showLabel?: boolean;
}

function AdSlot({
  className = "",
  adFormat = "auto",
  adLayoutKey,
  adSlot,
  showLabel = true,
}: AdSlotProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const hasHydrated = useRef(false);

  const [consent, setConsent] = useState<string | null>(() => {
    try { return localStorage.getItem("consent_ads"); } catch { return null; }
  });

  // 用户当场点击 Accept/Decline 后同步状态，无需刷新页面
  useEffect(() => {
    const onConsentChange = () => {
      try { setConsent(localStorage.getItem("consent_ads")); } catch { /* ignore */ }
    };
    window.addEventListener("consent-changed", onConsentChange);
    return () => window.removeEventListener("consent-changed", onConsentChange);
  }, []);

  useEffect(() => {
    if (!isAdSenseEnabled() || !adRef.current) return;
    if (consent !== "yes") return;
    try {
      // AdSense 脚本是 async 加载的。如果它还没就绪，先自己初始化推送队列：
      // 脚本加载完成后会自动处理队列里的 push（AdSense 官方标准写法）。
      // 之前这里遇到 undefined 直接 return，会导致广告永远不请求。
      const w = window as unknown as { adsbygoogle?: unknown[] };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
    } catch {
      // ignore ads loading errors
    }
  }, [consent]);

  const slot = adSlot || ADSENSE_AD_SLOT;
  const dataAttrs: Record<string, string> = {
    "data-ad-client": ADSENSE_PUB_ID,
    "data-full-width-responsive": "true",
  };

  if (slot) dataAttrs["data-ad-slot"] = slot;

  if (adFormat) dataAttrs["data-ad-format"] = adFormat;
  if (adLayoutKey) dataAttrs["data-ad-layout-key"] = adLayoutKey;

  // 没有 slot ID 时 AdSense 无法填充广告单元，渲染占位而不是无效的 <ins>
  const isEnabled = isAdSenseEnabled() && Boolean(slot);

  if (!isEnabled) return <div className={`my-6 ${className}`} style={{ minHeight: 200 }} aria-hidden />;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <ins
        ref={adRef as unknown as React.RefObject<HTMLModElement>}
        className="adsbygoogle"
        style={{ display: "block" }}
        {...dataAttrs}
      />
    </div>
  );
}

export default function AdBanner(props: AdSlotProps) {
  return (
    <div className="my-6">
      <AdSlot className="max-w-4xl mx-auto" adFormat="auto" {...props} />
    </div>
  );
}

export function AdSidebar(props: Omit<AdSlotProps, "showLabel">) {
  return (
    <div className="sticky top-24">
      <AdSlot
        className="max-w-xs mx-auto lg:mx-0"
        adFormat="auto"
        showLabel={false}
        {...props}
      />
    </div>
  );
}

export function AdInContent(props: AdSlotProps) {
  return (
    <div className="my-8 py-6 border-y border-gray-100">
      <AdSlot className="max-w-3xl mx-auto" adFormat="auto" {...props} />
    </div>
  );
}