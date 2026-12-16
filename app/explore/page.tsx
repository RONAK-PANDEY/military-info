import Link from "next/link";
import type { Metadata } from "next";
import { Database, ImageIcon, Search } from "lucide-react";
import ExploreBrowser from "@/components/ExploreBrowser";

export const metadata: Metadata = {
  title: "Explore the Atlas | Equipment and Technology",
  description: "Search and filter military equipment, defence technology and country profiles in the Global Defence Atlas.",
  alternates: { canonical: "/explore" },
};

export default async function ExplorePage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const params = await searchParams;
  return <>
    <section className="page-hero compact-hero"><div className="section-kicker">THE REFERENCE LIBRARY</div><h1>Explore the <em>atlas.</em></h1><p>Discover military equipment, defence technology and the systems that shape global security. Every entry starts with a clear visual overview and quick facts.</p><div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Explore</div></section>
    <section className="section-block page-content-block"><div className="feature-strip"><div><Database size={20}/><span><strong>Object-based profiles</strong><small>One subject per page, with quick facts first.</small></span></div><div><ImageIcon size={20}/><span><strong>Visual-first learning</strong><small>Photographs, diagrams and timelines.</small></span></div><div><Search size={20}/><span><strong>Connected knowledge</strong><small>Explore related countries and topics.</small></span></div></div><ExploreBrowser initialQuery={params.q || ""} initialCategory={params.category || "All"}/></section>
  </>;
}
