import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles } from "@/lib/data";
import ArticleDetailView from "@/components/ArticleDetailView";

const domainArticles = articles.filter((a) => a.domain === "geopolitics");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = domainArticles.find((entry) => entry.slug === slug);
  if (!article) return { title: "Geopolitics article not found" };
  return {
    title: `${article.title} | Geopolitics`,
    description: article.subtitle,
    alternates: { canonical: `/geopolitics/${article.slug}` },
    openGraph: { title: article.title, description: article.subtitle, type: "article", images: [{ url: article.image, alt: article.imageAlt }] },
  };
}

export function generateStaticParams() {
  return domainArticles.map((a) => ({ slug: a.slug }));
}

export default async function GeopoliticsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = domainArticles.find((a) => a.slug === slug);
  if (!article) notFound();
  return <ArticleDetailView article={article} backHref="/geopolitics" backLabel="All geopolitics" />;
}
