import { notFound } from "next/navigation";
import { articles } from "@/lib/data";
import ArticleDetailView from "@/components/ArticleDetailView";

const domainArticles = articles.filter((a) => a.domain === "future-warfare");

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
