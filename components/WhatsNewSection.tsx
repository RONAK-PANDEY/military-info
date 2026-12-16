"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { articles, countries, equipment } from "@/lib/data";

type FilterKey =
  | "all"
  | "countries"
  | "geopolitics"
  | "articles"
  | "unmanned"
  | "arsenal";

type WhatsNewItem = {
  title: string;
  category: string;
  href: string;
  updatedAt: string;
  filterGroup: Exclude<FilterKey, "all">;
  summary: string;
  image: string;
  imageAlt: string;
  imageCaption?: string;
  priority: number;
};

const ITEMS_TO_SHOW = 12;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Updates" },
  { key: "countries", label: "Countries" },
  { key: "geopolitics", label: "Geopolitics" },
  { key: "articles", label: "Other Articles" },
  { key: "unmanned", label: "Drones & Robotics" },
  { key: "arsenal", label: "Equipment" },
];

function formatUpdatedAt(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function getAllRecentItems(): WhatsNewItem[] {
  const countryItems: WhatsNewItem[] = countries.map((country) => {
    const cover = country.gallery?.[0];
    return {
      title: country.name,
      category: "COUNTRY PROFILE",
      href: `/country/${country.slug}`,
      updatedAt: country.updatedAt,
      filterGroup: "countries",
      summary: country.overview,
      image: cover?.src ?? country.image,
      imageAlt: cover?.alt ?? `${country.name} profile image`,
      imageCaption: cover?.caption,
      priority: 0,
    };
  });

  const articleItems: WhatsNewItem[] = articles.map((article) => ({
    title: article.title,
    category: article.tag,
    href: `/${article.domain}/${article.slug}`,
    updatedAt: article.updatedAt,
    filterGroup: article.domain === "geopolitics" ? "geopolitics" : "articles",
    summary: article.summary,
    image: article.image,
    imageAlt: article.imageAlt,
    priority: 1,
  }));

  const equipmentItems: WhatsNewItem[] = equipment.map((item) => ({
    title: item.name,
    category: `${item.category.toUpperCase()} · ${item.origin.toUpperCase()}`,
    href: `/equipment/${item.slug}`,
    updatedAt: item.updatedAt,
    filterGroup: item.category === "Unmanned systems" ? "unmanned" : "arsenal",
    summary: item.description,
    image: item.image,
    imageAlt: item.imageAlt,
    imageCaption: item.imageCredit,
    priority: 2,
  }));

  return [...countryItems, ...articleItems, ...equipmentItems].sort(
    (a, b) =>
      b.updatedAt.localeCompare(a.updatedAt) ||
      a.priority - b.priority ||
      a.title.localeCompare(b.title)
  );
}

export function WhatsNewSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const allItems = useMemo(() => getAllRecentItems(), []);

  const filteredItems = useMemo(
    () =>
      activeFilter === "all"
        ? allItems
        : allItems.filter((item) => item.filterGroup === activeFilter),
    [activeFilter, allItems]
  );
  const visibleItems = filteredItems.slice(0, ITEMS_TO_SHOW);
  const latestUpdatedAt = allItems[0]?.updatedAt;

  return (
    <section className="section-block" aria-labelledby="whats-new-heading">
      <div className="section-heading">
        <div>
          <div className="section-kicker">LATEST IN THE ATLAS</div>
          <h2 id="whats-new-heading">What&apos;s New</h2>
          <p>
            Recent additions and revisions to country profiles, articles, and
            equipment references.
          </p>
        </div>
        {latestUpdatedAt && (
          <span className="whats-new-latest">
            <Clock size={15} aria-hidden="true" />
            Latest entry updated{" "}
            <time dateTime={latestUpdatedAt}>{formatUpdatedAt(latestUpdatedAt)}</time>
          </span>
        )}
      </div>

      <div className="whats-new-filters" role="group" aria-label="Filter recent updates">
        {FILTERS.map((filter) => (
          <button
            key={filter.key}
            type="button"
            aria-pressed={activeFilter === filter.key}
            onClick={() => setActiveFilter(filter.key)}
            className={
              activeFilter === filter.key ? "primary-button" : "secondary-button"
            }
          >
            {filter.label}
          </button>
        ))}
      </div>

      <p className="whats-new-count" aria-live="polite">
        Showing {visibleItems.length} recent{" "}
        {activeFilter === "all"
          ? "atlas entries"
          : FILTERS.find((filter) => filter.key === activeFilter)?.label.toLowerCase()}
      </p>

      {visibleItems.length === 0 ? (
        <div className="empty-state">
          <h3>No updates in this category yet</h3>
          <p>Try another filter or browse the full atlas.</p>
        </div>
      ) : (
        <div className="whats-new-grid" aria-live="polite">
          {visibleItems.map((item) => (
            <Link href={item.href} key={item.href} className="whats-new-card">
              <span className="whats-new-card-image">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 520px) 100vw, (max-width: 920px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
              </span>
              <span className="whats-new-card-copy">
                <span className="whats-new-card-meta">
                  <span>{item.category}</span>
                  <time dateTime={item.updatedAt}>{formatUpdatedAt(item.updatedAt)}</time>
                </span>
                <strong>{item.title}</strong>
                <span className="whats-new-card-summary">{item.summary}</span>
                {item.imageCaption && (
                  <span className="whats-new-card-caption">{item.imageCaption}</span>
                )}
                <span className="whats-new-card-link">
                  Read the update <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
