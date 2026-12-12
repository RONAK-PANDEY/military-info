"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X, Globe2 } from "lucide-react";
import { countries, equipment } from "@/lib/data";
import { CountryCard, EquipmentCard } from "@/components/Cards";

const PAGE_SIZE = 24;

export default function ExploreBrowser({
  initialQuery = "",
  initialCategory = "All",
}: {
  initialQuery?: string;
  initialCategory?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [originFilter, setOriginFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categories = ["All", ...Array.from(new Set(equipment.map((item) => item.category)))];
  const originOptions = ["All", "United States", "China", "India", "International"];

  const { equipmentResults, countryResults } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const equipmentResults = equipment.filter((item) => {
      const matchesQuery =
        !q ||
        [
          item.name,
          item.category,
          item.type,
          item.origin,
          item.description,
          item.manufacturer,
          item.history,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);

      const matchesCategory = category === "All" || item.category === category;

      let matchesOrigin = true;
      if (originFilter === "United States") {
        matchesOrigin = item.origin.toLowerCase().includes("united states");
      } else if (originFilter === "China") {
        matchesOrigin = item.origin.toLowerCase().includes("china");
      } else if (originFilter === "India") {
        matchesOrigin = item.origin.toLowerCase().includes("india");
      } else if (originFilter === "International") {
        matchesOrigin =
          !item.origin.toLowerCase().includes("united states") &&
          !item.origin.toLowerCase().includes("china") &&
          !item.origin.toLowerCase().includes("india");
      }

      return matchesQuery && matchesCategory && matchesOrigin;
    });

    const countryResults =
      category === "All" && q
        ? countries.filter((country) =>
            [
              country.name,
              country.region,
              country.capital,
              country.overview,
              country.government,
              country.neighbours.join(" "),
            ]
              .join(" ")
              .toLowerCase()
              .includes(q)
          )
        : [];

    return { equipmentResults, countryResults };
  }, [query, category, originFilter]);

  const total = equipmentResults.length + countryResults.length;
  const pagedEquipment = equipmentResults.slice(0, visibleCount);
  const hasMore = equipmentResults.length > visibleCount;

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setOriginFilter("All");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <div className="filter-bar">
        <div className="search-field">
          <Search size={17} />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search 100+ equipment, systems, countries or technology..."
          />
          <kbd>/</kbd>
        </div>
        <div className="filter-select">
          <SlidersHorizontal size={15} />
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Filter by equipment category"
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="filter-select">
          <Globe2 size={15} />
          <select
            value={originFilter}
            onChange={(e) => {
              setOriginFilter(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Filter by country or origin"
          >
            {originOptions.map((o) => (
              <option key={o} value={o}>
                Origin: {o}
              </option>
            ))}
          </select>
        </div>
        {(query || category !== "All" || originFilter !== "All") && (
          <button className="clear-filter" onClick={resetFilters}>
            <X size={15} /> Clear
          </button>
        )}
      </div>

      <div className="result-caption">
        Showing <strong>{pagedEquipment.length + countryResults.length}</strong> of{" "}
        <strong>{total}</strong> matching reference {total === 1 ? "entry" : "entries"}
      </div>

      {countryResults.length > 0 && (
        <section className="search-result-group">
          <div className="section-heading small-heading">
            <div>
              <div className="section-kicker">COUNTRY PROFILES</div>
              <h2>Countries matching your search</h2>
            </div>
          </div>
          <div className="card-grid">
            {countryResults.map((country) => (
              <CountryCard country={country} key={country.slug} />
            ))}
          </div>
        </section>
      )}

      {pagedEquipment.length > 0 && (
        <section className="search-result-group">
          <div className="section-heading small-heading">
            <div>
              <div className="section-kicker">EQUIPMENT &amp; TECHNOLOGY</div>
              <h2>Reference entries ({equipmentResults.length})</h2>
            </div>
          </div>
          <div className="card-grid">
            {pagedEquipment.map((item) => (
              <EquipmentCard item={item} key={item.slug} />
            ))}
          </div>
          {hasMore && (
            <div className="load-more-wrap">
              <button
                type="button"
                className="load-more-btn"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              >
                Load more entries ({equipmentResults.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>
      )}

      {total === 0 && (
        <div className="empty-state">
          <Search size={28} />
          <h3>No matching entries</h3>
          <p>Try another keyword or clear the category and origin filters.</p>
        </div>
      )}
    </>
  );
}
