"use client";

import { useMemo, useState } from "react";
import { Activity, ArrowRight, CheckCircle2, RotateCcw, ShieldCheck } from "lucide-react";
import type { Scenario } from "@/lib/data";

export default function SimulationPlayer({ scenario }: { scenario: Scenario }) {
  const [round, setRound] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>(() => Object.fromEntries(scenario.indicators.map((item) => [item, 50])));
  const [decisions, setDecisions] = useState<{label:string;explanation:string}[]>([]);
  const [finished, setFinished] = useState(false);
  const [showDebrief, setShowDebrief] = useState(false);
  const roundChoices = scenario.choices[round];
  const average = useMemo(() => Math.round(Object.values(scores).reduce((a,b)=>a+b,0)/Math.max(1,Object.values(scores).length)), [scores]);
  const ending = average >= 72 ? "Resilient outcome" : average >= 52 ? "Contained but fragile" : average >= 38 ? "Serious system stress" : "Escalation and cascading harm";

  function choose(index: number) {
    const option = roundChoices[index];
    setScores(current => {
      const updated = {...current};
      for (const [key, value] of Object.entries(option.impacts)) updated[key] = Math.max(0, Math.min(100, (updated[key] ?? 50) + value));
      return updated;
    });
    setDecisions(current => [...current, {label: option.label, explanation: option.explanation}]);
    if (round + 1 >= scenario.choices.length) setFinished(true); else setRound(round + 1);
  }
  function restart() { setRound(0); setScores(Object.fromEntries(scenario.indicators.map((item) => [item,50]))); setDecisions([]); setFinished(false); setShowDebrief(false); }

  return <div className="simulation-player">
    <div className="sim-player-head"><div><div className="section-kicker"><Activity size={14}/> INTERACTIVE LEARNING SCENARIO</div><h2>{finished ? "Simulation complete" : `Decision round ${round + 1} of ${scenario.choices.length}`}</h2><p>{finished ? "Review the outcome and what your decisions changed." : "Review the situation, then choose the response you think best balances competing priorities."}</p></div><span className="sim-step">{finished ? "REVIEW" : `0${round+1} / 0${scenario.choices.length}`}</span></div>
    <div className="sim-indicators">{scenario.indicators.map((indicator) => <div className="indicator-card" key={indicator}><div className="indicator-head"><span>{indicator}</span><strong>{scores[indicator]}</strong></div><div className="indicator-track"><i style={{width:`${scores[indicator]}%`}}/></div></div>)}</div>
    {!finished ? <div className="decision-area"><div className="decision-context"><span className="context-label">DECISION {round+1}</span><h3>{round===0?"What should be verified or done first?":"A new update arrives. What do you do now?"}</h3><p>{round===0?scenario.briefing:"The situation has shifted. Use the indicators above to weigh speed, verification and the people affected."}</p></div><div className="decision-options" role="radiogroup" aria-label={`Decision round ${round+1}`}>{roundChoices.map((option,index)=><button className="decision-option" key={option.label} type="button" role="radio" aria-checked="false" onClick={()=>choose(index)}><span className="option-letter">{String.fromCharCode(65+index)}</span><span className="option-copy"><strong>{option.label}</strong><small>{option.explanation}</small></span><ArrowRight size={18} aria-hidden="true"/></button>)}</div></div> : <div className="sim-outcome" aria-live="polite"><div className="outcome-icon"><CheckCircle2 size={28}/></div><span className="context-label">SIMULATED OUTCOME</span><h3>{ending}</h3><p>Your scenario indicator average is <strong>{average}/100</strong>. This is a simplified learning model, not a real-world forecast or prediction.</p><div className="outcome-summary"><strong>Your decision path</strong>{decisions.map((d,i)=><div className="decision-log" key={i}><span>{i+1}</span><div><b>{d.label}</b><p>{d.explanation}</p></div></div>)}</div><button className="secondary-button" onClick={()=>setShowDebrief(!showDebrief)}><ShieldCheck size={16}/>{showDebrief?"Hide learning review":"Read learning review"}</button>{showDebrief&&<div className="debrief-box"><strong>What this scenario teaches</strong><p>{scenario.debrief}</p></div>}<button className="primary-button" onClick={restart}><RotateCcw size={16}/> Try another path</button></div>}
    <div className="sim-safety"><ShieldCheck size={15}/> Fictional educational scenario. Indicators are illustrative and do not predict real events or model operational systems.</div>
  </div>;
}
