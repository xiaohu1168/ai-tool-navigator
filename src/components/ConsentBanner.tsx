"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export default function ConsentBanner() {
  const isZh = usePathname().startsWith("/zh");
  const [consent, setConsent] = useState<string | null>(null);
  const [show, setShow] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("consent_ads");
      setConsent(stored);
      if (!stored) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  const handleAction = (value: string) => {
    setExiting(true);
    setTimeout(() => {
      try {
        localStorage.setItem("consent_ads", value);
      } catch { /* ignore */ }
      // 通知广告组件立即响应（无需刷新页面）
      window.dispatchEvent(new Event("consent-changed"));
      setShow(false);
      setConsent(value);
    }, 300);
  };

  if (!show) return null;

  return (
    <div
      className={`fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:bottom-8 z-50 transition-all duration-300 ${
        exiting ? "opacity-0 translate-y-4 pointer-events-none" : "opacity-100 translate-y-0"
      }`}
    >
      <div className="max-w-sm md:max-w-md bg-card border border-border rounded-xl shadow-xl p-5">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <h4 className="text-sm font-semibold mb-1">
              {isZh ? "Cookie 与广告偏好" : "Cookie & Ad Preferences"}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isZh
                ? "我们使用 Cookie 和广告追踪来维持本站运营并改善你的体验。"
                : "We use cookies and ad tracking to support this site and improve your experience."}
            </p>
            <div className="flex items-center gap-2 mt-3">
              <Button
                size="sm"
                className="h-7 px-3 text-xs bg-primary hover:bg-primary/90"
                onClick={() => handleAction("yes")}
              >
                {isZh ? "同意" : "Accept"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-7 px-3 text-xs"
                onClick={() => handleAction("no")}
              >
                {isZh ? "拒绝" : "Decline"}
              </Button>
            </div>
          </div>
          <button
            onClick={() => {
              setExiting(true);
              setTimeout(() => {
                setShow(false);
                // Don't set consent_ads when closing without choosing
                // This allows ads to attempt loading on next visit
              }, 300);
            }}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label={isZh ? "关闭提示" : "Close banner"}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
