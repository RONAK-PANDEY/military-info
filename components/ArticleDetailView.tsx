"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Bookmark, CheckCircle2 } from "lucide-react";
import type { Article } from "@/lib/types";
import { countries } from "@/lib/data";
import StructuredData from "@/components/StructuredData";

export default function ArticleDetailView({
  article,
  backHref,
  backLabel,
}: {
  article: Article;
  backHref: string;
  backLabel: string;
}) {
  const linkedCountries = countries.filter((c) => article.relatedCountries.includes(c.slug));
  const [bookmarked, setBookmarked] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem("atlas-bookmarks") || "[]") as string[];
      setBookmarked(saved.includes(article.slug));
    } catch {
      window.localStorage.removeItem("atlas-bookmarks");
      setBookmarked(false);
    }
  }, [article.slug]);

  useEffect(() => {
    const updateProgress = () => {
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = documentHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / documentHeight) * 100)) : 100;
      setProgress(nextProgress);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  function toggleBookmark() {
    let saved: string[] = [];
    try {
      saved = JSON.parse(window.localStorage.getItem("atlas-bookmarks") || "[]") as string[];
    } catch {
      saved = [];
    }
    const next = saved.includes(article.slug)
      ? saved.filter((slug) => slug !== article.slug)
      : [...saved, article.slug];
    window.localStorage.setItem("atlas-bookmarks", JSON.stringify(next));
    setBookmarked(next.includes(article.slug));
  }

  return (
    <>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.subtitle,
        dateModified: article.updatedAt,
        image: article.image,
        publisher: { "@type": "Organization", name: "Global Defence Atlas" },
      }} />
      <div className="reading-progress" aria-hidden="true"><span style={{ width: `${progress}%` }}/></div>
      <div className="detail-topline">
        <Link href={backHref}>
          <ArrowLeft size={15} /> {backLabel}
        </Link>
        <span>
          {article.tag} · {article.readTime}
        </span>
      </div>

      <section className="country-profile-hero">
        <Image src={article.image} alt={article.imageAlt} fill sizes="100vw" priority style={{objectFit:"cover"}} />
        <div className="country-profile-overlay" />
        <div className="country-profile-copy">
          <div className="section-kicker light-kicker">{article.tag}</div>
          <h1>{article.title}</h1>
          <p>{article.subtitle}</p>
          <span className="country-date">
            {article.readTime} · Updated {article.updatedAt}
          </span>
          <button type="button" className={`article-bookmark ${bookmarked ? "saved" : ""}`} onClick={toggleBookmark} aria-pressed={bookmarked}>
            <Bookmark size={16} fill={bookmarked ? "currentColor" : "none"} />
            {bookmarked ? "Saved" : "Save article"}
          </button>
        </div>
      </section>

      <section className="section-block country-profile-content">
        <div className="country-layout">
          <div className="country-sections">
            <article className="country-section-card">
              <div className="country-section-number">00</div>
              <div className="country-section-main">
                <h2>Overview</h2>
                <p>{article.summary}</p>
              </div>
            </article>

            {article.sections.map((sec, i) => (
              <article className="country-section-card" key={sec.heading}>
                <div className="country-section-number">{String(i + 1).padStart(2, "0")}</div>
                <div className="country-section-main">
                  <h2>{sec.heading}</h2>
                  <p>{sec.body}</p>
                  {sec.points && (
                    <ul>
                      {sec.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>

          <aside className="country-sidebar">
            <div className="sidebar-card">
              <span className="section-kicker">KEY TAKEAWAYS</span>
              {article.keyTakeaways.map((kt) => (
                <div key={kt} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <CheckCircle2 size={14} style={{ flexShrink: 0, marginTop: 3, color: "#2d8468" }} />
                  <strong style={{ fontSize: 12, fontWeight: 600 }}>{kt}</strong>
                </div>
              ))}
            </div>

            {linkedCountries.length > 0 && (
              <div className="sidebar-card muted-sidebar">
                <span className="section-kicker">RELATED COUNTRIES</span>
                {linkedCountries.map((c) => (
                  <Link key={c.slug} href={`/country/${c.slug}`} style={{ display: "block", marginTop: 6 }}>
                    {c.flag} {c.name} <ArrowUpRight size={13} />
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>

        <div className="content-panel country-source-panel">
          <div className="section-kicker">FURTHER READING &amp; SOURCES</div>
          <h2>Reference links</h2>
          <div className="source-list">
            {article.sources.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
                {s.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
