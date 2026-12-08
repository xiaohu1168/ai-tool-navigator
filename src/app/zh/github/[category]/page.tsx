import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GithubCategoryView from "@/components/github/GithubCategoryView";
import { getGithubRankings } from "@/lib/github";
import { githubCategoryContent } from "@/lib/githubContent";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://heyaihub.com";

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return getGithubRankings().categories.map((category) => ({
    category: category.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const content = githubCategoryContent[category];
  if (!content) return { title: "GitHub 榜单 | Hey AI Hub" };
  return {
    title: `${content.titleZh} — GitHub AI 开源项目榜单 | Hey AI Hub`,
    description: content.subtitleZh,
    alternates: {
      canonical: `${SITE}/zh/github/${category}`,
      languages: {
        en: `${SITE}/github/${category}`,
        zh: `${SITE}/zh/github/${category}`,
      },
    },
    openGraph: {
      title: `${content.titleZh} — GitHub AI 开源项目榜单`,
      description: content.subtitleZh,
      images: [
        {
          url: `${SITE}/api/og?type=brand&title=${encodeURIComponent(
            `${content.titleZh} GitHub 榜单`
          )}`,
          width: 1200,
          height: 630,
          alt: `${content.titleZh} GitHub 榜单`,
        },
      ],
    },
  };
}

export default async function GithubZhCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!githubCategoryContent[category]) notFound();
  return (
    <>
      <Header />
      <GithubCategoryView categoryId={category} isZh />
      <Footer />
    </>
  );
}
