import Link from "next/link";
import type { Metadata } from "next";
import { Globe2, Map, Scale } from "lucide-react";
import CountryExplorer from "@/components/CountryExplorer";
import WorldMapExplorer from "@/components/WorldMapExplorer";

export const metadata: Metadata = {
  title: "Country Profiles and Comparison",
  description: "Explore country geography, government, economy, armed forces and international relationships, with side-by-side comparison.",
  alternates: { canonical: "/countries" },
};

export default function CountriesPage() {
  return <>
    <section className="country-hero page-hero"><div className="country-hero-image"/><div className="country-hero-text"><div className="section-kicker light-kicker">KNOW YOUR COUNTRY</div><h1>Discover your nation.<br/><em>Understand its place.</em></h1><p>Explore a country's geography, history, people, government, economy, defence, science and international relationships—all in one clear profile.</p><div className="hero-actions"><Link href="/country/india" className="light-button">Explore India <Globe2 size={16}/></Link><span>Search or select any available profile below</span></div></div></section>
    <section className="section-block page-content-block"><WorldMapExplorer/><div className="section-heading"><div><div className="section-kicker">COUNTRY EXPLORER</div><h2>Choose a country</h2><p>Start with the overview, then open any subject for more detail.</p></div><div className="country-traits"><span><Map size={15}/> Geography</span><span><Scale size={15}/> Government</span><span><Globe2 size={15}/> Global relations</span></div></div><CountryExplorer/></section>
  </>;
}
