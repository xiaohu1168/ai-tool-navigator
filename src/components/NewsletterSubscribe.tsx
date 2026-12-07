"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "already" | "error";

interface Props {
  /** Renders Chinese copy when true, English when false. */
  isZh?: boolean;
  /** Extra Tailwind classes applied to the wrapper (e.g. layout tweaks). */
  className?: string;
  /** Headline. Falls back to a default based on `isZh`. */
  title?: string;
  /** Compact mode: smaller, inline, for use next to page titles. */
  compact?: boolean;
}

export default function NewsletterSubscribe({ isZh, className, title, compact }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const t = isZh
    ? {
        headline: "订阅 AI 工具周报",
        sub: "每周精选 AI 工具新动态、评测与对比，直送邮箱。",
        placeholder: "你的邮箱地址",
        button: "订阅",
        success: "✓ 已订阅！",
        already: "✓ 已订阅",
        error: "稍后重试",
        invalid: "请输入有效的邮箱地址",
        disabled: "订阅中...",
      }
    : {
        headline: "Get Weekly AI Tool Updates",
        sub: "Hand-picked AI tool news, reviews, and comparisons, every week.",
        placeholder: "Your email address",
        button: "Subscribe",
        success: "✓ Subscribed!",
        already: "✓ Subscribed",
        error: "Try again later",
        invalid: "Please enter a valid email address",
        disabled: "Subscribing...",
      };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 2000);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      // 200 (new), 201 (legacy success), and 409 (already) all mean success.
      if (res.status === 200 || res.status === 201) {
        setStatus("success");
      } else if (res.status === 409) {
        setStatus("already");
      } else if (res.status === 400) {
        setStatus("idle");
      } else {
        setStatus("error");
      }
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  const done = status === "success" || status === "already";

  if (compact) {
    return (
      <div className={className}>
        <form onSubmit={handleSubmit} className="flex items-center gap-2" noValidate>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            required
            disabled={status === "submitting"}
            className="w-44 md:w-52 rounded-lg border border-input bg-background px-3 py-1.5 text-xs placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="shrink-0 rounded-lg bg-primary text-primary-foreground px-3 py-1.5 text-xs font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {status === "submitting" ? t.disabled : t.button}
          </button>
        </form>
        <div className="h-4 text-xs" aria-live="polite">
          {status === "success" && <span className="text-green-600 dark:text-green-400">{t.success}</span>}
          {status === "already" && <span className="text-green-600 dark:text-green-400">{t.already}</span>}
          {status === "error" && <span className="text-red-600 dark:text-red-400">{email.trim() ? t.error : t.invalid}</span>}
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="mb-3">
        <h3 className="font-semibold text-foreground text-base">
          {title ?? t.headline}
        </h3>
        <p className="text-sm text-muted-foreground mt-1">{t.sub}</p>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2" noValidate>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          required
          disabled={status === "submitting"}
          className="min-w-0 flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="shrink-0 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? t.disabled : t.button}
        </button>
      </form>

      <div className="h-5 mt-2 text-sm" aria-live="polite">
        {status === "success" && (
          <span className="text-green-600 dark:text-green-400">{t.success}</span>
        )}
        {status === "already" && (
          <span className="text-green-600 dark:text-green-400">{t.already}</span>
        )}
        {status === "error" && (
          <span className="text-red-600 dark:text-red-400">
            {email.trim() ? t.error : t.invalid}
          </span>
        )}
      </div>

      {done && (
        <p className="sr-only">{isZh ? "已订阅" : "Subscribed"}</p>
      )}
    </div>
  );
}
