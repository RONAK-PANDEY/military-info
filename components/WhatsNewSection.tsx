import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { articles, equipment } from "@/lib/data";

const LAST_UPDATED_LABEL = "2026-12-16 · 20:02 IST";

type WhatsNewItem = {
  title: string;
  category: string;
  href: string;
  updatedAt: string;
};

function getRecentUpdates(limit = 8): WhatsNewItem[] {
  const articleItems: WhatsNewItem[] = articles.map((a) => ({
    title: a.title,
    category: a.tag,
    href: `/${a.domain}/${a.slug}`,
    updatedAt: a.updatedAt,
  }));

  const equipmentItems: WhatsNewItem[] = equipment.map((e) => ({
    title: e.name,
    category: `${e.category.toUpperCase()} · ${e.origin.toUpperCase()}`,
    href: `/equipment/${e.slug}`,
    updatedAt: e.updatedAt,
  }));

  return [...articleItems, ...equipmentItems]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit);
}

export function WhatsNewSection() {
  const recentItems = getRecentUpdates(8);

  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <div className="section-kicker">LATEST INTELLIGENCE &amp; ARSENAL</div>
          <h2>What&apos;s New</h2>
          <p>Recently added operations, geopolitical briefs, unmanned systems, and platforms.</p>
        </div>
        <span
          className="secondary-link"
          style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
          aria-label={`Last updated ${LAST_UPDATED_LABEL}`}
        >
          <Clock size={15} />
          Last updated: {LAST_UPDATED_LABEL}
        </span>
      </div>

      <div className="country-tags" style={{ marginBottom: "1.25rem" }}>
        <Link href="/history">OPERATIONS &amp; HISTORY</Link>
        <Link href="/geopolitics">GEOPOLITICS</Link>
        <Link href="/future-warfare">FUTURE WARFARE</Link>
        <Link href="/explore">DRONES &amp; ARSENAL</Link>
        <Link href="/countries">COUNTRIES</Link>
      </div>

      <div className="simulation-mini-grid">
        {recentItems.map((item) => (
          <Link href={item.href} key={item.href}>
            <span>
              {item.category} · {item.updatedAt}
            </span>
            <strong>{item.title}</strong>
            <ArrowUpRight size={16} />
          </Link>
        ))}
      </div>
    </section>
  );
}
