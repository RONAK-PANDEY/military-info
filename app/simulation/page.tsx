import Link from "next/link";
import type { Metadata } from "next";
import { Activity, ArrowRight, ShieldCheck } from "lucide-react";
import { scenarios } from "@/lib/data";
import { ScenarioCard } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Fictional Crisis Simulations",
  description: "Practice decisions about uncertainty, diplomacy, human oversight and civilian protection in fictional crisis scenarios.",
  alternates: { canonical: "/simulation" },
};

export default function SimulationIndexPage() {
  const categoryCount = new Set(scenarios.map((scenario) => scenario.category)).size;

  return <>
    <section className="simulation-hero page-hero"><div className="section-kicker light-kicker">GLOBAL CRISIS SIMULATION LAB</div><h1>Think clearly.<br/><em>Understand consequences.</em></h1><p>Explore fictional, educational scenarios about diplomacy, uncertainty, autonomous systems and global infrastructure. Your choices reveal how complex systems respond under pressure.</p><div className="hero-stats"><div><strong>{String(categoryCount).padStart(2, "0")}</strong><span>SCENARIO TYPES</span></div><div><strong>{scenarios.length}</strong><span>AVAILABLE SCENARIOS</span></div><div><strong>2+</strong><span>DECISION ROUNDS</span></div></div></section>
    <section className="section-block page-content-block"><div className="section-heading"><div><div className="section-kicker">CHOOSE A SCENARIO</div><h2>Explore the simulations</h2><p>Each scenario includes a briefing, decision rounds, changing indicators and an after-action learning review.</p></div></div><div className="card-grid">{scenarios.map(s=><ScenarioCard key={s.slug} scenario={s}/>)}</div>
      <div className="simulation-principles"><div><ShieldCheck size={22}/><strong>Designed for learning</strong><p>Understand uncertainty, communication, human oversight and civilian protection.</p></div><div><Activity size={22}/><strong>See interconnected effects</strong><p>Track how one choice can affect several systems at once.</p></div><div><ArrowRight size={22}/><strong>Replay and compare</strong><p>Try different options and compare the decision paths you create.</p></div></div>
      <p className="micro-note">These scenarios are fictional teaching models. Scores are illustrative and are not predictions, operational models or recommendations for real-world military action.</p>
    </section>
  </>;
}
