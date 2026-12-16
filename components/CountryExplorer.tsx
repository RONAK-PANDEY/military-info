"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, ArrowLeftRight, RotateCcw } from "lucide-react";
import { countries } from "@/lib/data";
import { CountryCard } from "@/components/Cards";

export default function CountryExplorer() {
  const [query, setQuery] = useState("");
  const [first, setFirst] = useState("india");
  const [second, setSecond] = useState("china");
  const [third, setThird] = useState("united-states");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("atlas-country-comparison");
      if (!stored) return;
      const saved = JSON.parse(stored) as { first?: string; second?: string; third?: string };
      if (saved.first) setFirst(saved.first);
      if (saved.second) setSecond(saved.second);
      if (saved.third) setThird(saved.third);
    } catch {
      window.localStorage.removeItem("atlas-country-comparison");
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("atlas-country-comparison", JSON.stringify({ first, second, third }));
  }, [first, second, third]);

  function resetComparison() {
    setFirst("india");
    setSecond("china");
    setThird("united-states");
  }

  const visible = useMemo(
    () =>
      countries.filter((c) =>
        `${c.name} ${c.region} ${c.capital} ${c.overview}`.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  const a = countries.find((c) => c.slug === first) || countries[0];
  const b = countries.find((c) => c.slug === second) || countries[1] || countries[0];
  const c = countries.find((c) => c.slug === third) || countries[2] || countries[0];
  const inventoryCategories = Array.from(
    new Set(countries.flatMap((country) => country.inventory?.map((item) => item.category) || []))
  );

  return (
    <>
      <div className="filter-bar">
        <div className="search-field">
          <Search size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search India, the United States, China or Russia..."
          />
        </div>
        <span className="result-caption">{visible.length} deep country profiles</span>
      </div>

      <div className="card-grid">
        {visible.map((country) => (
          <CountryCard country={country} key={country.slug} />
        ))}
      </div>

      <section className="compare-panel">
        <div className="section-kicker">
          <ArrowLeftRight size={15} /> THREE-NATION COMPARISON
        </div>
        <h2>Compare USA, China &amp; India side-by-side</h2>
        <p className="muted">
          A descriptive comparison of geography, governance, economy, and defence context across the
          three core atlas nations.
        </p>
        <button type="button" className="comparison-reset" onClick={resetComparison}>
          <RotateCcw size={14} /> Reset comparison
        </button>

        <div className="compare-selects three-col">
          <label>
            Country 1
            <select value={first} onChange={(e) => setFirst(e.target.value)}>
              {countries.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Country 2
            <select value={second} onChange={(e) => setSecond(e.target.value)}>
              {countries.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Country 3
            <select value={third} onChange={(e) => setThird(e.target.value)}>
              {countries.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="compare-grid three-col">
          <div className="compare-country">
            <span>{a.flag}</span>
            <h3>{a.name}</h3>
            <small>{a.region}</small>
          </div>
          <div className="compare-country">
            <span>{b.flag}</span>
            <h3>{b.name}</h3>
            <small>{b.region}</small>
          </div>
          <div className="compare-country">
            <span>{c.flag}</span>
            <h3>{c.name}</h3>
            <small>{c.region}</small>
          </div>
        </div>

        <div className="compare-table three-col">
          {[
            ["Capital", a.capital, b.capital, c.capital],
            ["Government", a.government, b.government, c.government],
            ["Currency", a.currency, b.currency, c.currency],
            ["Languages", a.languages, b.languages, c.languages],
            [
              "Key Metrics",
              a.keyMetrics?.[0] ? `${a.keyMetrics[0].label}: ${a.keyMetrics[0].value} (${a.keyMetrics[0].year})` : "See profile",
              b.keyMetrics?.[0] ? `${b.keyMetrics[0].label}: ${b.keyMetrics[0].value} (${b.keyMetrics[0].year})` : "See profile",
              c.keyMetrics?.[0] ? `${c.keyMetrics[0].label}: ${c.keyMetrics[0].value} (${c.keyMetrics[0].year})` : "See profile",
            ],
            [
              "Service Branches",
              a.serviceBranches ? `${a.serviceBranches.length} branches` : "See profile",
              b.serviceBranches ? `${b.serviceBranches.length} branches` : "See profile",
              c.serviceBranches ? `${c.serviceBranches.length} branches` : "See profile",
            ],
            [
              "Land Neighbours",
              `${a.neighbours.length} (${a.neighbours.slice(0, 4).join(", ")}${a.neighbours.length > 4 ? "…" : ""})`,
              `${b.neighbours.length} (${b.neighbours.slice(0, 4).join(", ")}${b.neighbours.length > 4 ? "…" : ""})`,
              `${c.neighbours.length} (${c.neighbours.slice(0, 4).join(", ")}${c.neighbours.length > 4 ? "…" : ""})`,
            ],
            ...inventoryCategories.map((category) => [
              category,
              a.inventory?.find((item) => item.category === category)?.value || "See profile",
              b.inventory?.find((item) => item.category === category)?.value || "See profile",
              c.inventory?.find((item) => item.category === category)?.value || "See profile",
            ] as [string, string, string, string]),
          ].map((row) => (
            <div className="compare-row three-col" key={row[0]}>
              <strong>{row[0]}</strong>
              <span>{row[1]}</span>
              <span>{row[2]}</span>
              <span>{row[3]}</span>
            </div>
          ))}
        </div>

        <p className="micro-note">
          This is a descriptive comparison, not a ranking of national strength. Information can
          change; check the linked country profiles and primary sources.
        </p>
      </section>
    </>
  );
}
