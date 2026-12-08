import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GithubHubView from "@/components/github/GithubHubView";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://heyaihub.com";

export const metadata: Metadata = {
  title: "GitHub AI 开源项目排行榜（每周更新）| Hey AI Hub",
  description:
    "覆盖 AI 编程、Agent、本地大模型和 RAG 的 GitHub 开源项目榜单，每周更新 star、fork、许可证与最近提交时间。",
  alternates: {
    canonical: `${SITE}/zh/github`,
    languages: {
      en: `${SITE}/github`,
      zh: `${SITE}/zh/github`,
    },
  },
  openGraph: {
    title: "GitHub AI 开源项目排行榜 | Hey AI Hub",
    description:
      "覆盖 AI 编程、Agent、本地大模型和 RAG 的 GitHub 开源项目榜单。",
    images: [
      {
        url: `${SITE}/api/og?type=brand&title=${encodeURIComponent(
          "GitHub AI 开源项目排行榜"
        )}`,
        width: 1200,
        height: 630,
        alt: "GitHub AI 开源项目排行榜",
      },
    ],
  },
};

export const revalidate = 86400;

export default function GithubZhPage() {
  return (
    <>
      <Header />
      <GithubHubView isZh />
      <Footer />
    </>
  );
}
