"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Bookmark, Search, SlidersHorizontal, X, Globe2, RotateCcw } from "lucide-react";
import { countries, equipment } from "@/lib/data";
import { CountryCard, EquipmentCard } from "@/components/Cards";

const PAGE_SIZE = 24;
type SavedSearch = { id: string; query: string; category: string; origin: string };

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
  const searchRef = useRef<HTMLInputElement>(null);
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("atlas-saved-searches");
      if (stored) setSavedSearches(JSON.parse(stored) as SavedSearch[]);
    } catch {
      setSavedSearches([]);
    }
  }, []);

  useEffect(() => {
    if (!saveMessage) return;
    const timeout = window.setTimeout(() => setSaveMessage(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [saveMessage]);

  function persistSavedSearches(next: SavedSearch[]) {
    setSavedSearches(next);
    window.localStorage.setItem("atlas-saved-searches", JSON.stringify(next));
  }

  function saveSearch() {
    if (!query.trim() && category === "All" && originFilter === "All") {
      setSaveMessage("Set a keyword or filter before saving.");
      return;
    }
    const duplicate = savedSearches.some((item) =>
      item.query === query.trim() && item.category === category && item.origin === originFilter
    );
    if (duplicate) {
      setSaveMessage("This search is already saved.");
      return;
    }
    const next = [
      ...savedSearches,
      {
        id: `${Date.now()}-${savedSearches.length}`,
        query: query.trim(),
        category,
        origin: originFilter,
      },
    ].slice(-8);
    persistSavedSearches(next);
    setSaveMessage("Search saved.");
  }

  function restoreSearch(item: SavedSearch) {
    setQuery(item.query);
    setCategory(item.category);
    setOriginFilter(item.origin);
    setVisibleCount(PAGE_SIZE);
  }

  function removeSavedSearch(id: string) {
    persistSavedSearches(savedSearches.filter((item) => item.id !== id));
  }

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const target = event.target as HTMLElement;
        if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA" && !target.isContentEditable) {
          event.preventDefault();
          searchRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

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
            ref={searchRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search by platform, country, type or manufacturer..."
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
          <button type="button" className="clear-filter" onClick={resetFilters}>
            <X size={15} /> Clear
          </button>
        )}
        <button type="button" className="save-search-button" onClick={saveSearch}>
          <Bookmark size={15} /> Save search
        </button>
      </div>

      <div className="saved-search-row" aria-live="polite">
        {savedSearches.length > 0 && <span>Saved searches</span>}
        {savedSearches.map((item) => (
          <div className="saved-search-chip" key={item.id}>
            <button type="button" onClick={() => restoreSearch(item)}>
              <RotateCcw size={13} />
              {item.query || item.category !== "All" ? item.query || item.category : `Origin: ${item.origin}`}
            </button>
            <button type="button" className="saved-search-remove" onClick={() => removeSavedSearch(item.id)} aria-label="Remove saved search">
              <X size={12} />
            </button>
          </div>
        ))}
        {saveMessage && <strong className="save-search-message">{saveMessage}</strong>}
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
            {pagedEquipment.map((item, index) => (
              <EquipmentCard item={item} key={item.slug} eager={index === 0} />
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
