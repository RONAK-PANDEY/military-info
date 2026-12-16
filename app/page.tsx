import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Globe2, Search, ShieldCheck, Sparkles, Swords, Waves, Zap } from "lucide-react";
import { categories, countries, equipment, scenarios } from "@/lib/data";
import { CountryCard, EquipmentCard, ScenarioCard } from "@/components/Cards";
import { WhatsNewSection } from "@/components/WhatsNewSection";

export default function HomePage() {
  return <>
    <section className="hero-shell">
      <div className="hero-backdrop"/>
      <div className="hero-content">
        <div className="hero-eyebrow"><span className="live-dot"/> AN INTERACTIVE KNOWLEDGE PLATFORM <span className="eyebrow-line"/></div>
        <h1>Understand the forces<br/><em>shaping our world.</em></h1>
        <p>Explore military technology, discover every country's story, understand global affairs and learn how decisions can shape international security.</p>
        <form action="/explore" className="hero-search"><Search size={19}/><input name="q" placeholder="Search aircraft, countries, ships, technologies..."/><button type="submit">Explore atlas <ArrowRight size={16}/></button></form>
        <div className="hero-quicklinks"><span>Popular:</span><Link href="/countries">Know your country</Link><Link href="/simulation">Crisis simulations</Link><Link href="/future-warfare">AI & robotics</Link></div>
      </div>
      <div className="hero-stamp"><Globe2 size={17}/><span>GLOBAL<br/>PERSPECTIVE</span></div>
      <div className="hero-bottom"><span>01 / KNOWLEDGE</span><span>02 / CONTEXT</span><span>03 / CONSEQUENCES</span></div>
    </section>

    <section className="section-block intro-block">
      <div className="intro-lead"><div className="section-kicker">THE KNOWLEDGE ATLAS</div><h2>One place to explore<br/><span>the bigger picture.</span></h2></div>
      <div className="intro-copy"><p>More than a catalogue. Connect equipment to the country that develops it, the history that shaped it and the technology behind it.</p><Link href="/explore" className="text-link">Explore all topics <ArrowUpRight size={16}/></Link></div>
    </section>

    <WhatsNewSection />

    <section className="section-block">
      <div className="section-heading"><div><div className="section-kicker">EXPLORE THE ATLAS</div><h2>Browse by domain</h2><p>Start with a subject. Follow the connections wherever they lead.</p></div><Link href="/explore" className="secondary-link">All categories <ArrowRight size={15}/></Link></div>
      <div className="domain-grid">{categories.map((c,i)=><Link href={c.href} key={c.title} className={`domain-card domain-${i}`}><img src={c.image} alt="" loading="lazy"/><div className="domain-overlay"/><div className="domain-content"><span>{c.count}</span><h3>{c.title}</h3><p>{c.desc}</p><b><ArrowUpRight size={18}/></b></div></Link>)}</div>
    </section>

    <section className="country-feature section-block">
      <div className="country-feature-bg"/>
      <div className="country-feature-content"><div className="section-kicker light-kicker">YOUR WORLD, UNDERSTOOD</div><div className="country-feature-title"><h2>Know your<br/><em>country.</em></h2><span className="country-feature-icon"><Globe2 size={34}/></span></div><p>Choose a nation and explore its geography, history, people, government, economy, armed forces, defence industry and international relationships.</p><Link href="/countries" className="light-button">Explore country profiles <ArrowRight size={16}/></Link><div className="country-tags"><span>GEOGRAPHY</span><span>HISTORY</span><span>ECONOMY</span><span>DEFENCE</span><span>DIPLOMACY</span></div></div>
      <div className="country-feature-side"><div className="mini-world"><div className="mini-world-grid"/><div className="mini-world-dot dot-one"/><div className="mini-world-dot dot-two"/><div className="mini-world-dot dot-three"/><div className="mini-world-label">COUNTRY<br/>EXPLORER</div></div><div className="country-feature-caption"><strong>{countries.length} country profiles</strong><span>Starter reference library · more can be added</span></div></div>
    </section>

    <section className="section-block">
      <div className="section-heading"><div><div className="section-kicker">FEATURED REFERENCE ENTRIES</div><h2>Explore the equipment</h2><p>Quick facts, photographs, development history and specifications.</p></div><Link href="/explore" className="secondary-link">View library <ArrowRight size={15}/></Link></div>
      <div className="card-grid">{equipment.slice(0,4).map((item)=><EquipmentCard item={item} key={item.slug}/>)}</div>
    </section>

    <section className="section-block split-feature">
      <div className="future-visual"><img src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1300" alt="Robotics and artificial intelligence technology"/><div className="future-visual-chip"><Bot size={17}/> FUTURE SECURITY</div><div className="future-visual-caption">AI · AUTONOMY · ROBOTICS · SPACE</div></div>
      <div className="split-feature-copy"><div className="section-kicker">WHAT COMES NEXT</div><h2>Warfare is changing.<br/><em>Understand why.</em></h2><p>Explore artificial intelligence, autonomous systems, drones, cyber defence, space security and the ethical questions surrounding emerging technology.</p><ul className="check-list"><li><ShieldCheck size={16}/> Human oversight and accountability</li><li><ShieldCheck size={16}/> Autonomous systems and robotics</li><li><ShieldCheck size={16}/> Cyber, space and information security</li></ul><Link href="/future-warfare" className="primary-button">Explore future warfare <ArrowRight size={16}/></Link></div>
    </section>

    <section className="simulation-feature section-block">
      <div className="simulation-feature-head"><div><div className="section-kicker light-kicker">THINK UNDER PRESSURE</div><h2>Small decisions.<br/><em>Global consequences.</em></h2><p>Step into fictional crisis scenarios. Review uncertain information, make decisions and see how consequences ripple across diplomacy, public trust, infrastructure and human safety.</p><Link href="/simulation" className="light-button">Enter simulation lab <ArrowRight size={16}/></Link></div><div className="sim-orbit"><div className="orbit-ring ring-a"/><div className="orbit-ring ring-b"/><div className="orbit-center"><Globe2 size={48}/><span>GLOBAL<br/>SYSTEMS</span></div><span className="orbit-node node-a"><Swords size={17}/></span><span className="orbit-node node-b"><Zap size={17}/></span><span className="orbit-node node-c"><Waves size={17}/></span></div></div>
      <div className="simulation-mini-grid">{scenarios.slice(0,3).map((s)=><Link href={`/simulation/${s.slug}`} key={s.slug}><span>{s.category}</span><strong>{s.title}</strong><ArrowUpRight size={16}/></Link>)}</div>
    </section>

    <section className="section-block">
      <div className="section-heading"><div><div className="section-kicker">KNOW THE WORLD</div><h2>Country profiles</h2><p>Understand the nations, institutions and relationships shaping global affairs.</p></div><Link href="/countries" className="secondary-link">All countries <ArrowRight size={15}/></Link></div>
      <div className="card-grid">{countries.slice(0,3).map((country)=><CountryCard key={country.slug} country={country}/>)}</div>
    </section>

    <section className="atlas-cta section-block"><div className="cta-icon"><Sparkles size={24}/></div><div><div className="section-kicker">YOUR LEARNING COMPANION</div><h2>Curious about something?</h2><p>Ask Atlas AI to explain a country, technology, historical event or geopolitical concept in simple language.</p></div><div className="cta-actions"><Link href="/learning" className="primary-button">Visit learning centre <ArrowRight size={16}/></Link><span>Gemini-powered assistant · add your API key to enable chat</span></div></section>
  </>;
}
