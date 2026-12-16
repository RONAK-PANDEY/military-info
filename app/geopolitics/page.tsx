import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Globe2, Handshake, MapPinned, Scale, Ship, TrendingUp } from "lucide-react";
import { articles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Geopolitics | Alliances, Trade and Maritime Security",
  description: "Read context-rich explainers on maritime routes, alliances, trade, borders and international relations.",
  alternates: { canonical: "/geopolitics" },
};

const topics = [
  { icon: MapPinned, title: "Geography and power", desc: "How borders, terrain, distance, ports and chokepoints influence national choices." },
  { icon: Handshake, title: "Alliances and institutions", desc: "Understand NATO, the UN, BRICS, QUAD, AUKUS, SCO and regional organisations." },
  { icon: Ship, title: "Maritime geopolitics", desc: "Explore sea lanes, exclusive economic zones, maritime law and strategic waterways." },
  { icon: TrendingUp, title: "Trade and resources", desc: "Energy security, minerals, food systems, supply chains and economic interdependence." },
  { icon: Scale, title: "Diplomacy and international law", desc: "Treaties, negotiations, sanctions, mediation and international legal frameworks." },
  { icon: Globe2, title: "Regional relationships", desc: "Study how countries cooperate, compete and manage disputes with their neighbours." },
];

export default function GeopoliticsPage() {
  const geoArticles = articles.filter((a) => a.domain === "geopolitics");

  return (
    <>
      <section className="geopolitics-hero page-hero">
        <div className="section-kicker light-kicker">GLOBAL RELATIONS &amp; INTERNATIONAL SECURITY</div>
        <h1>
          Understand the
          <br />
          <em>world&apos;s relationships.</em>
        </h1>
        <p>
          Geopolitics connects geography, economics, history, national interests and diplomacy.
          Learn why places matter and how decisions ripple across borders.
        </p>
        <Link href="/countries" className="light-button">
          Explore USA, China &amp; India profiles <ArrowUpRight size={16} />
        </Link>
      </section>

      <section className="section-block page-content-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">DEEP-DIVE BRIEFINGS ({geoArticles.length})</div>
            <h2>Geopolitics articles</h2>
            <p>Focused explainers on maritime chokepoints, alliances, supply chains, and USA–China–India dynamics.</p>
          </div>
        </div>

        <div className="card-grid" style={{ marginBottom: 42 }}>
          {geoArticles.map((article) => (
            <Link href={`/geopolitics/${article.slug}`} className="equipment-card" key={article.slug}>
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
            <div className="section-kicker">CORE KNOWLEDGE AREAS</div>
            <h2>Explore geopolitics</h2>
            <p>Short explainers first, deeper analysis when you need it.</p>
          </div>
        </div>
        <div className="topic-grid">
          {topics.map((t, i) => (
            <article className="topic-card" key={t.title}>
              <div className="topic-number">0{i + 1}</div>
              <div className="topic-icon">
                <t.icon size={22} />
              </div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </article>
          ))}
        </div>

        <div className="content-panel">
          <div className="section-kicker">HOW TO READ A GEOPOLITICAL ISSUE</div>
          <h2>Look beyond the headline</h2>
          <div className="steps-grid">
            <div><b>01</b><strong>Geography</strong><p>Where is it? What physical or maritime features matter?</p></div>
            <div><b>02</b><strong>Actors</strong><p>Which governments, organisations, communities and businesses are involved?</p></div>
            <div><b>03</b><strong>Interests</strong><p>What political, economic, security or humanitarian concerns shape decisions?</p></div>
            <div><b>04</b><strong>Consequences</strong><p>Who is affected, what can change and what paths reduce risk?</p></div>
          </div>
        </div>

        <div className="callout-panel">
          <div className="callout-icon"><Scale size={22} /></div>
          <div>
            <strong>Balanced research standard</strong>
            <p>Present competing claims fairly, separate evidence from interpretation, date current information and include humanitarian consequences.</p>
          </div>
        </div>
      </section>
    </>
  );
}
