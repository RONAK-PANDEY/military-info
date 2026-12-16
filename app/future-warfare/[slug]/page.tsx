import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles } from "@/lib/data";
import ArticleDetailView from "@/components/ArticleDetailView";

const domainArticles = articles.filter((a) => a.domain === "future-warfare");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = domainArticles.find((entry) => entry.slug === slug);
  if (!article) return { title: "Future warfare article not found" };
  return {
    title: `${article.title} | Future Warfare`,
    description: article.subtitle,
    alternates: { canonical: `/future-warfare/${article.slug}` },
    openGraph: { title: article.title, description: article.subtitle, type: "article", images: [{ url: article.image, alt: article.imageAlt }] },
  };
}

export function generateStaticParams() {
  return domainArticles.map((a) => ({ slug: a.slug }));
}

export default async function FutureWarfareArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = domainArticles.find((a) => a.slug === slug);
  if (!article) notFound();
  return (
    <ArticleDetailView
      article={article}
      backHref="/future-warfare"
      backLabel="Future warfare & tech"
    />
  );
}
