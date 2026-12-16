import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, ShieldCheck } from "lucide-react";
import { scenarios } from "@/lib/data";
import SimulationPlayer from "@/components/SimulationPlayer";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const scenario = scenarios.find((entry) => entry.slug === slug);
  if (!scenario) return { title: "Simulation not found" };
  return {
    title: `${scenario.title} | Crisis Simulation`,
    description: scenario.summary,
    alternates: { canonical: `/simulation/${scenario.slug}` },
    openGraph: { title: `${scenario.title} | Global Defence Atlas`, description: scenario.summary, type: "article", images: [{ url: scenario.image, alt: scenario.imageAlt ?? `${scenario.title} scenario illustration` }] },
  };
}

export function generateStaticParams() { return scenarios.map(s=>({slug:s.slug})); }
export default async function ScenarioPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const scenario=scenarios.find(s=>s.slug===slug); if(!scenario) notFound();
  return <>
    <div className="detail-topline"><Link href="/simulation"><ArrowLeft size={15}/> All simulations</Link><span>Simulation lab / {scenario.category}</span></div>
    <section className="scenario-detail-hero"><Image src={scenario.image} alt={scenario.imageAlt ?? `${scenario.title} scenario illustration`} fill sizes="100vw" priority style={{objectFit:"cover"}}/><div className="scenario-detail-overlay"/><div className="scenario-detail-copy"><div className="section-kicker light-kicker">FICTIONAL LEARNING SCENARIO</div><span className="object-category">{scenario.category}</span><h1>{scenario.title}</h1><p>{scenario.summary}</p><div className="scenario-meta"><span><Clock3 size={14}/>{scenario.duration}</span><span>{scenario.difficulty}</span><span><ShieldCheck size={14}/> Educational</span></div></div></section>
    <section className="section-block simulation-page-content"><div className="scenario-intro"><span className="section-kicker">BEFORE YOU BEGIN</span><h2>Read the briefing</h2><p>{scenario.briefing}</p><div className="scenario-objectives"><strong>What you will track</strong><div>{scenario.indicators.map(i=><span key={i}>{i}</span>)}</div></div></div><SimulationPlayer scenario={scenario}/></section>
  </>;
}
