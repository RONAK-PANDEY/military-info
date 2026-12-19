import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Bot, BrainCircuit, Cpu, Radar, Satellite, ShieldCheck, Waves } from "lucide-react";
import { articles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Future Technology and Security",
  description: "Read about military autonomy, drones, space, cyber security and the public questions around emerging systems.",
  alternates: { canonical: "/future-warfare" },
};

const topics = [
  { icon: BrainCircuit, title: "AI and decision support", desc: "Machine learning, data analysis, sensor fusion, decision-support systems and reliability." },
  { icon: Bot, title: "Robotics and autonomy", desc: "Ground, air and maritime robots; human supervision, safety and accountability." },
  { icon: Radar, title: "Drones and sensing", desc: "Uncrewed aircraft, civilian applications, airspace safety and counter-drone policy." },
  { icon: ShieldCheck, title: "Cyber and information security", desc: "Cyber resilience, disinformation, critical infrastructure and digital trust." },
  { icon: Satellite, title: "Space security", desc: "Satellites, communications, navigation, space debris and international space law." },
  { icon: Waves, title: "Emerging systems", desc: "Directed-energy research, quantum technologies, advanced materials and new propulsion." },
];

export default function FutureWarfarePage() {
  const futureArticles = articles.filter((a) => a.domain === "future-warfare");

  return (
    <>
      <section className="future-hero page-hero">
        <div className="section-kicker light-kicker">TECHNOLOGY &amp; PUBLIC POLICY</div>
        <h1>
          New systems.
          <br />
          <em>Old questions of control.</em>
        </h1>
        <p>
          Prototypes make bold claims. This section looks at what is publicly known, what remains
          uncertain and who is responsible when a system is used.
        </p>
        <Link href="/simulation" className="light-button">
          Try a fictional scenario <ArrowUpRight size={16} />
        </Link>
      </section>

      <section className="section-block page-content-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">ARTICLES ({futureArticles.length})</div>
            <h2>Read the technology briefings</h2>
            <p>Public research, policy choices and safety questions around emerging systems.</p>
          </div>
        </div>

        <div className="card-grid" style={{ marginBottom: 42 }}>
          {futureArticles.map((article, index) => (
            <Link href={`/future-warfare/${article.slug}`} className="atlas-card equipment-card" key={article.slug}>
              <div className="card-image-wrap">
                <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" loading={index === 0 ? "eager" : "lazy"} style={{objectFit:"cover"}} />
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
            <div className="section-kicker">TOPICS IN THIS SECTION</div>
            <h2>What the pages cover</h2>
            <p>Each topic starts with the public record and names the questions still open.</p>
          </div>
          <Cpu size={25} className="section-heading-icon" />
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
          <div className="section-kicker">THE HUMAN QUESTION</div>
          <h2>Technology does not remove responsibility</h2>
          <p className="large-body">
            As systems become more automated, society must ask who is responsible when a system makes
            a mistake, how people can challenge its output and what meaningful human control should
            look like.
          </p>
          <div className="principle-grid">
            <span>Reliability</span>
            <span>Human oversight</span>
            <span>Accountability</span>
            <span>Transparency</span>
            <span>International law</span>
            <span>Risk reduction</span>
          </div>
        </div>

        <div className="callout-panel">
          <div className="callout-icon"><BrainCircuit size={22} /></div>
          <div>
            <strong>Educational boundary</strong>
            <p>Coverage focuses on public research, design concepts, social impact, safety and policy—not instructions for weapon construction, targeting or operational use.</p>
          </div>
        </div>
      </section>
    </>
  );
}
