import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Bot, BrainCircuit, Cpu, Radar, Satellite, ShieldCheck, Waves } from "lucide-react";
import { articles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Future Warfare, AI and Emerging Technology",
  description: "Explore AI, autonomy, space, cyber resilience, quantum technology and the policy questions around emerging systems.",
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
        <div className="section-kicker light-kicker">EMERGING DEFENCE &amp; SECURITY TECHNOLOGY</div>
        <h1>
          The future is
          <br />
          <em>already changing.</em>
        </h1>
        <p>
          Explore emerging military technologies through engineering, policy, ethics and public
          research. Understand both the promise and the risks.
        </p>
        <Link href="/simulation" className="light-button">
          Explore AI and crisis simulations <ArrowUpRight size={16} />
        </Link>
      </section>

      <section className="section-block page-content-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">EMERGING DOMAIN BRIEFINGS ({futureArticles.length})</div>
            <h2>Deep-dive technology articles</h2>
            <p>Engineering, policy, and safety perspectives on AI, space, cyber, subsea cables, and quantum tech.</p>
          </div>
        </div>

        <div className="card-grid" style={{ marginBottom: 42 }}>
          {futureArticles.map((article) => (
            <Link href={`/future-warfare/${article.slug}`} className="equipment-card" key={article.slug}>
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
            <div className="section-kicker">FUTURE TECHNOLOGY LIBRARY</div>
            <h2>Six areas to explore</h2>
            <p>Each topic explains the concept simply and identifies the main policy debates.</p>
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
