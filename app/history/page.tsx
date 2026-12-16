import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, CalendarRange, Landmark } from "lucide-react";
import { articles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Military History and Institutional History",
  description: "Study aviation, naval, nuclear, space and defence-industrial history with evidence and source links.",
  alternates: { canonical: "/history" },
};

const eras = [
  { year: "Before 1500", title: "Ancient and medieval worlds", desc: "Early states, empires, fortifications, trade routes and the evolution of organised armed forces." },
  { year: "1500–1800", title: "Early modern transformation", desc: "Gunpowder empires, naval expansion, colonial competition and changing state systems." },
  { year: "1800–1914", title: "Industrial age warfare", desc: "Mass production, railways, telegraphy, industrial economies and modern military institutions." },
  { year: "1914–1945", title: "World wars", desc: "The First and Second World Wars, total war, industrial mobilisation and the reshaping of borders." },
  { year: "1945–1991", title: "Cold War and decolonisation", desc: "Nuclear deterrence, proxy conflicts, alliances, independence movements and space competition." },
  { year: "1991–today", title: "Post-Cold War to contemporary era", desc: "Regional conflicts, globalisation, counterterrorism, cyber security and renewed great-power competition." },
];

export default function HistoryPage() {
  const historyArticles = articles.filter((a) => a.domain === "history");

  return (
    <>
      <section className="history-hero page-hero">
        <div className="section-kicker light-kicker">HISTORICAL KNOWLEDGE ARCHIVE</div>
        <h1>
          History explains
          <br />
          <em>the present.</em>
        </h1>
        <p>
          Explore how societies, technology, geography and political decisions shaped the conflicts
          and institutions of today.
        </p>
        <Link href="/learning" className="light-button">
          Explore learning centre <ArrowUpRight size={16} />
        </Link>
      </section>

      <section className="section-block page-content-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">HISTORICAL CASE STUDIES ({historyArticles.length})</div>
            <h2>Technology &amp; institutional history</h2>
            <p>How aviation, naval fleets, radar, spaceflight, and national defence industries evolved.</p>
          </div>
        </div>

        <div className="card-grid" style={{ marginBottom: 42 }}>
          {historyArticles.map((article) => (
            <Link href={`/history/${article.slug}`} className="equipment-card" key={article.slug}>
              <div className="card-media">
                <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" style={{objectFit:"cover"}} />
                <span className="card-badge">{article.readTime}</span>
              </div>
              <div className="card-body">
                <div className="card-meta">{article.tag}</div>
                <h3>{article.title}</h3>
                <p>{article.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="section-heading">
          <div>
            <div className="section-kicker">EXPLORE BY ERA</div>
            <h2>A timeline of military history</h2>
            <p>Use the timeline as a map. Each era connects to events, countries, technology and sources.</p>
          </div>
          <CalendarRange size={24} className="section-heading-icon" />
        </div>
        <div className="history-timeline">
          {eras.map((e, i) => (
            <div className="history-era" key={e.year}>
              <div className="history-era-marker">{String(i + 1).padStart(2, "0")}</div>
              <div className="history-era-year">{e.year}</div>
              <div className="history-era-copy">
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="content-panel">
          <div className="section-kicker">STUDY A CONFLICT</div>
          <h2>Every conflict profile should answer</h2>
          <div className="question-grid">
            <div><BookOpen size={18} /><strong>What happened?</strong><p>Dates, participants, chronology and verified events.</p></div>
            <div><Landmark size={18} /><strong>Why did it happen?</strong><p>Historical background, political objectives and context.</p></div>
            <div><CalendarRange size={18} /><strong>What changed?</strong><p>Human, economic, political and international consequences.</p></div>
          </div>
        </div>

        <div className="callout-panel">
          <div className="callout-icon"><BookOpen size={22} /></div>
          <div>
            <strong>History is not a scoreboard</strong>
            <p>Present civilian suffering, displacement, law, diplomacy and peace efforts alongside military history. Avoid glorifying violence.</p>
          </div>
        </div>
      </section>
    </>
  );
}
