import Link from "next/link";
import type { Metadata } from "next";
import ExploreBrowser from "@/components/ExploreBrowser";
import { equipment } from "@/lib/data";

export const metadata: Metadata = {
  title: "Equipment and Technology Reference",
  description:
    "Search equipment and defence-technology profiles with public specifications, service history, images and source links.",
  alternates: { canonical: "/explore" },
};

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <section className="page-hero compact-hero">
        <div className="section-kicker">EQUIPMENT &amp; TECHNOLOGY</div>
        <h1>
          Look up a platform
          <br />
          <em>or system.</em>
        </h1>
        <p>
          Search {equipment.length} profiles by name, country or category. Each
          record covers the public facts, the image, and where the information
          came from.
        </p>
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          Reference library
        </div>
      </section>

      <section className="section-block page-content-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">FIND A RECORD</div>
            <h2>Search by name or narrow the list</h2>
            <p>Use a platform name, country, type or manufacturer.</p>
          </div>
        </div>
        <ExploreBrowser
          initialQuery={params.q || ""}
          initialCategory={params.category || "All"}
        />
      </section>
    </>
  );
}
