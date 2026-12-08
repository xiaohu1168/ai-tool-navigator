import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GithubHubView from "@/components/github/GithubHubView";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://heyaihub.com";

export const metadata: Metadata = {
  title: "GitHub Open-Source AI Rankings — Updated Weekly | Hey AI Hub",
  description:
    "A curated, weekly-updated leaderboard of the most-starred open-source AI projects for coding, agents, local LLMs, and RAG. Compare stars, forks, licenses, and recent activity.",
  alternates: {
    canonical: `${SITE}/github`,
    languages: {
      en: `${SITE}/github`,
      zh: `${SITE}/zh/github`,
    },
  },
  openGraph: {
    title: "GitHub Open-Source AI Rankings | Hey AI Hub",
    description:
      "The most-starred open-source AI projects across coding, agents, local LLMs, and RAG.",
    images: [
      {
        url: `${SITE}/api/og?type=brand&title=${encodeURIComponent(
          "GitHub Open-Source AI Rankings"
        )}`,
        width: 1200,
        height: 630,
        alt: "GitHub Open-Source AI Rankings",
      },
    ],
  },
};

export const revalidate = 86400;

export default function GithubPage() {
  return (
    <>
      <Header />
      <GithubHubView isZh={false} />
      <Footer />
    </>
  );
}
