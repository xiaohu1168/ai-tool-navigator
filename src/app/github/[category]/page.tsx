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
  if (!content) return { title: "GitHub Ranking | Hey AI Hub" };
  return {
    title: `${content.title} — GitHub Open-Source AI Rankings | Hey AI Hub`,
    description: content.subtitle,
    alternates: {
      canonical: `${SITE}/github/${category}`,
      languages: {
        en: `${SITE}/github/${category}`,
        zh: `${SITE}/zh/github/${category}`,
      },
    },
    openGraph: {
      title: `${content.title} — GitHub Open-Source AI Rankings`,
      description: content.subtitle,
      images: [
        {
          url: `${SITE}/api/og?type=brand&title=${encodeURIComponent(
            `${content.title} GitHub Rankings`
          )}`,
          width: 1200,
          height: 630,
          alt: `${content.title} GitHub Rankings`,
        },
      ],
    },
  };
}

export default async function GithubCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!githubCategoryContent[category]) notFound();
  return (
    <>
      <Header />
      <GithubCategoryView categoryId={category} isZh={false} />
      <Footer />
    </>
  );
}
