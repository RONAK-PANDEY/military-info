import type { Metadata } from "next";
import { scenarios } from "@/lib/data";
import { ScenarioCard } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Fictional Crisis Scenarios",
  description: "Work through fictional crisis exercises about uncertainty, diplomacy and civilian protection. Outcomes are teaching examples, not forecasts.",
  alternates: { canonical: "/simulation" },
};

export default function SimulationIndexPage() {
  return <>
    <section className="simulation-hero page-hero">
      <div className="section-kicker light-kicker">FICTIONAL DECISION EXERCISES</div>
      <h1>Make a call<br/><em>with incomplete information.</em></h1>
      <p>Work through fictional crises involving communication, diplomacy and civilian risk. The outcomes are teaching examples, not forecasts or operational advice.</p>
      <p className="simulation-count">{scenarios.length} scenarios · choose one to begin</p>
    </section>
    <section className="section-block page-content-block">
      <div className="section-heading">
        <div>
          <div className="section-kicker">SCENARIO FILES</div>
          <h2>Choose a situation</h2>
          <p>Each file gives you a briefing, a set of choices and a debrief.</p>
        </div>
      </div>
      <div className="card-grid">{scenarios.map((scenario) => <ScenarioCard key={scenario.slug} scenario={scenario} />)}</div>
      <aside className="callout-panel">
        <div>
          <strong>Keep the limits in mind</strong>
          <p>Scores illustrate how a made-up model responds. They do not predict real events or recommend real-world action.</p>
        </div>
      </aside>
    </section>
  </>;
}
