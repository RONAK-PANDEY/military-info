"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { articles, equipment } from "@/lib/data";

const LAST_UPDATED_LABEL = "2026-12-16 · 20:35 IST";

type FilterKey = "all" | "operations" | "geopolitics" | "unmanned" | "arsenal";

type WhatsNewItem = {
  title: string;
  category: string;
  href: string;
  updatedAt: string;
  filterGroup: Exclude<FilterKey, "all">;
};

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Updates" },
  { key: "operations", label: "Operations" },
  { key: "geopolitics", label: "Geopolitics" },
  { key: "unmanned", label: "Drones & Robotics" },
  { key: "arsenal", label: "Arsenal" },
];

function getAllRecentItems(): WhatsNewItem[] {
  const articleItems: WhatsNewItem[] = articles.map((a) => ({
    title: a.title,
    category: a.tag,
    href: `/${a.domain}/${a.slug}`,
    updatedAt: a.updatedAt,
    filterGroup: a.domain === "geopolitics" ? "geopolitics" : "operations",
  }));

  const equipmentItems: WhatsNewItem[] = equipment.map((e) => ({
    title: e.name,
    category: `${e.category.toUpperCase()} · ${e.origin.toUpperCase()}`,
    href: `/equipment/${e.slug}`,
    updatedAt: e.updatedAt,
    filterGroup: e.category === "Unmanned systems" ? "unmanned" : "arsenal",
  }));

  return [...articleItems, ...equipmentItems].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );
}

export function WhatsNewSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const allItems = useMemo(() => getAllRecentItems(), []);

  const visibleItems = useMemo(() => {
    const filtered =
      activeFilter === "all"
        ? allItems
        : allItems.filter((item) => item.filterGroup === activeFilter);
    return filtered.slice(0, 8);
  }, [activeFilter, allItems]);

  return (
    <section className="section-block" aria-labelledby="whats-new-heading">
      <div className="section-heading">
        <div>
          <div className="section-kicker">FRESHLY ADDED</div>
          <h2 id="whats-new-heading">What&apos;s New</h2>
          <p>New operations, geopolitical briefs, unmanned systems, and platforms added to the atlas.</p>
        </div>
        <span
          className="secondary-link"
          style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
          aria-label={`Last updated ${LAST_UPDATED_LABEL}`}
        >
          <Clock size={15} aria-hidden="true" />
          Last updated: {LAST_UPDATED_LABEL}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Filter recent updates"
        style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "18px" }}
      >
        {FILTERS.map((f) => {
          const isActive = activeFilter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(f.key)}
              className={isActive ? "primary-button" : "secondary-button"}
              style={{ padding: "8px 14px", fontSize: "11px" }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {visibleItems.length === 0 ? (
        <div className="empty-state">
          <h3>No updates in this category yet</h3>
          <p>Try selecting another filter or browse the full atlas.</p>
        </div>
      ) : (
        <div className="simulation-mini-grid">
          {visibleItems.map((item) => (
            <Link href={item.href} key={item.href}>
              <span>
                {item.category} · {item.updatedAt}
              </span>
              <strong>{item.title}</strong>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
