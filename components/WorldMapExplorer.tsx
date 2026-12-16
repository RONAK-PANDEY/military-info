"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import { Compass, MapPinned, ZoomIn } from "lucide-react";
import { countries } from "@/lib/data";

type CountryFeature = GeoJSON.Feature<GeoJSON.Geometry, { name: string }>;

const FOCUS_META: Record<
  string,
  { id: string; label: string; capitalCoords: [number, number]; viewBox: string }
> = {
  world: {
    id: "",
    label: "Global View",
    capitalCoords: [0, 20],
    viewBox: "0 0 960 480",
  },
  "united-states": {
    id: "840",
    label: "United States",
    capitalCoords: [-77.0369, 38.9072],
    viewBox: "55 85 280 165",
  },
  china: {
    id: "156",
    label: "China",
    capitalCoords: [116.4074, 39.9042],
    viewBox: "595 110 245 160",
  },
  india: {
    id: "356",
    label: "India",
    capitalCoords: [77.209, 28.6139],
    viewBox: "595 165 180 135",
  },
  russia: {
    id: "643",
    label: "Russian Federation",
    capitalCoords: [37.6173, 55.7558],
    viewBox: "420 20 540 260",
  },
};

const FEATURED_BY_ID: Record<string, string> = {
  "840": "united-states",
  "156": "china",
  "356": "india",
  "643": "russia",
};

export default function WorldMapExplorer() {
  const [active, setActive] = useState<string>("india");
  const [zoomMode, setZoomMode] = useState<string>("world");
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const selected = countries.find((c) => c.slug === active) || countries[0];

  const { countryPaths, graticulePath, capitalPins } = useMemo(() => {
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name: string }>;
    }>;
    const geo = feature(topology, topology.objects.countries);
    const projection = geoNaturalEarth1().fitExtent(
      [
        [14, 14],
        [946, 466],
      ],
      geo
    );
    const pathGen = geoPath(projection);

    const paths = (geo.features as CountryFeature[]).map((f) => {
      const id = String(f.id ?? "");
      const slug = FEATURED_BY_ID[id] ?? null;
      return {
        id: id || f.properties?.name || Math.random().toString(),
        name: f.properties?.name ?? "Territory",
        slug,
        d: pathGen(f) || "",
      };
    });

    const grat = pathGen(geoGraticule10()) || "";

    const pins = (["united-states", "china", "india", "russia"] as const)
      .map((slug) => {
        const meta = FOCUS_META[slug];
        const coords = projection(meta.capitalCoords);
        if (!coords) return null;
        return {
          slug,
          label: meta.label,
          x: coords[0],
          y: coords[1],
        };
      })
      .filter((p): p is { slug: "united-states" | "china" | "india" | "russia"; label: string; x: number; y: number } => Boolean(p));

    return { countryPaths: paths, graticulePath: grat, capitalPins: pins };
  }, []);

  const currentViewBox = FOCUS_META[zoomMode]?.viewBox ?? FOCUS_META.world.viewBox;

  const handleSelectCountry = (slug: string) => {
    setActive(slug);
    setZoomMode(slug);
  };

  return (
    <section className="world-map-panel">
      <div className="world-map-top">
        <div>
          <div className="section-kicker">
            <MapPinned size={14} /> NATURAL EARTH MAP
          </div>
          <h2>Four country profiles, on the map</h2>
          <p>
            Select one of the highlighted countries to see its location and open the full profile.
          </p>
        </div>
        <div className="map-current">
          <span>{selected.flag}</span>
          <div>
            <strong>{selected.name}</strong>
            <small>{selected.region}</small>
          </div>
        </div>
      </div>

      <div className="map-controls-bar">
        <div className="map-zoom-group" role="group" aria-label="Map focus controls">
          <button
            type="button"
            className={`map-focus-btn ${zoomMode === "world" ? "active" : ""}`}
            onClick={() => setZoomMode("world")}
          >
            <Compass size={13} /> World View
          </button>
          {(["united-states", "china", "india", "russia"] as const).map((slug) => {
            const c = countries.find((item) => item.slug === slug);
            if (!c) return null;
            return (
              <button
                key={slug}
                type="button"
                className={`map-focus-btn ${zoomMode === slug ? "active" : ""}`}
                onClick={() => handleSelectCountry(slug)}
              >
                <ZoomIn size={13} /> {c.flag} {c.name}
              </button>
            );
          })}
        </div>
        <div className="map-hover-pill">
          {hoveredName ? `Region: ${hoveredName}` : "Select a highlighted country"}
        </div>
      </div>

      <div className="world-map-art">
        <svg
          viewBox={currentViewBox}
          role="img"
          aria-label="Natural Earth map highlighting the United States, China, India and Russia"
          style={{ transition: "all 0.35s ease" }}
        >
          <rect width="960" height="480" fill="#eef4f7" />
          <path d={graticulePath} fill="none" stroke="#d5e2ea" strokeWidth="0.65" />
          <g>
            {countryPaths.map((c) => {
              const isFeatured = Boolean(c.slug);
              const isSelected = c.slug === active;
              return (
                <path
                  key={c.id}
                  d={c.d}
                  fill={
                    isSelected
                      ? "#2d8468"
                      : isFeatured
                        ? "#c8796e"
                        : "#d7e1e7"
                  }
                  fillOpacity={isSelected ? 0.92 : isFeatured ? 0.78 : 0.95}
                  stroke={isSelected ? "#164d3b" : isFeatured ? "#8d3f35" : "#b8c7d1"}
                  strokeWidth={isSelected ? 1.1 : isFeatured ? 0.85 : 0.45}
                  style={{ cursor: isFeatured ? "pointer" : "default", transition: "fill 0.2s ease" }}
                  onMouseEnter={() => setHoveredName(c.name)}
                  onMouseLeave={() => setHoveredName(null)}
                  onClick={() => {
                    if (c.slug) handleSelectCountry(c.slug);
                  }}
                />
              );
            })}
          </g>
          {capitalPins.map((pin) => {
            const isSel = active === pin.slug;
            return (
              <g
                key={pin.slug}
                className={`map-marker ${isSel ? "selected" : ""}`}
                onClick={() => handleSelectCountry(pin.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectCountry(pin.slug);
                  }
                }}
                aria-label={`Select ${pin.label}`}
              >
                <circle cx={pin.x} cy={pin.y} r={isSel ? 9 : 6} className="marker-halo" />
                <circle cx={pin.x} cy={pin.y} r="3.4" className="marker-core" />
                <text x={pin.x + 8} y={pin.y - 6} fontSize={zoomMode === "world" ? 11 : 7}>
                  {pin.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="world-map-bottom">
        <div>
          <strong>{selected.capital}</strong>
          <small>Capital city</small>
        </div>
        <div>
          <strong>{selected.government}</strong>
          <small>Government</small>
        </div>
        <Link href={`/country/${selected.slug}`}>
          Open {selected.name} profile <span>↗</span>
        </Link>
      </div>
    </section>
  );
}
