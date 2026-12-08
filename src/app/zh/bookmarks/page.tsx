import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "我的收藏 — Hey AI Hub",
  description: "保存在你浏览器中的 AI 工具收藏。",
};

import BookmarksContentZh from "./BookmarksContentZh";

export default function ZhBookmarksPage() {
  return <BookmarksContentZh />;
}
