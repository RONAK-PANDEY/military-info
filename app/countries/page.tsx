import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import CountryExplorer from "@/components/CountryExplorer";
import WorldMapExplorer from "@/components/WorldMapExplorer";
import { countries } from "@/lib/data";

export const metadata: Metadata = {
  title: "Four Country Profiles | Global Defence Atlas",
  description:
    "Read profiles of India, the United States, China and Russia, covering geography, government, history, economy and defence.",
  alternates: { canonical: "/countries" },
};

export default function CountriesPage() {
  return (
    <>
      <section className="country-hero page-hero">
        <div className="country-hero-image" aria-hidden="true">
          <Image
            src="/images/countries/india-vikramaditya.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="country-hero-text">
          <div className="section-kicker light-kicker">FOUR COUNTRY PROFILES</div>
          <h1>
            A country is
            <br />
            <em>more than its arsenal.</em>
          </h1>
          <p>
            These profiles cover India, the United States, China and Russia.
            Read about geography, institutions, the economy and defence policy
            alongside dated figures and sources.
          </p>
          <div className="hero-actions">
            <Link href="/country/india" className="light-button">
              Open the India profile
            </Link>
            <span>{countries.length} profiles in the atlas</span>
          </div>
        </div>
        <p className="country-hero-credit">
          Photo: Indian Navy (GODL-India).{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:INS_Vikramaditya_(R33)_with_a_Sea_Harrier"
            target="_blank"
            rel="noreferrer"
          >
            View source
          </a>
        </p>
      </section>

      <section className="section-block page-content-block">
        <WorldMapExplorer />
        <div className="section-heading">
          <div>
            <div className="section-kicker">COUNTRY PROFILES</div>
            <h2>Choose a country</h2>
            <p>Start with the overview, then follow any section that interests you.</p>
          </div>
        </div>
        <CountryExplorer />
      </section>
    </>
  );
}
