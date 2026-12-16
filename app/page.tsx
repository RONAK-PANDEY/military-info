import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Cpu, Search } from "lucide-react";
import {
  articles,
  categories,
  countries,
  courseTracks,
  equipment,
  scenarios,
} from "@/lib/data";
import { EquipmentCard } from "@/components/Cards";
import { WhatsNewSection } from "@/components/WhatsNewSection";
import { CONTACT_EMAIL } from "@/lib/site-config";

export default function HomePage() {
  const lessonCount = courseTracks.reduce(
    (total, track) => total + track.lessons.length,
    0
  );
  const featuredAircraft = equipment.find((item) => item.slug === "mq-9-reaper");
  const featuredCarrier = equipment.find((item) => item.slug === "aircraft-carrier");
  const featuredCarrierImage = "/images/countries/atlas-fleet.jpg";
  const featuredScenario = scenarios[0];

  return (
    <>
      <section className="hero-shell editorial-hero">
        <div className="hero-backdrop" aria-hidden="true">
          {featuredCarrier && (
            <Image
              src={featuredCarrierImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="hero-backdrop-image"
            />
          )}
        </div>
        <div className="hero-content">
          <div className="hero-eyebrow">A PUBLIC-SOURCE DEFENCE REFERENCE</div>
          <h1>
            Military subjects,
            <br />
            <em>with the sources attached.</em>
          </h1>
          <p>
            Look up equipment, read four country profiles, or follow a subject
            through history. Dates and source links stay close to the claims.
          </p>
          <form action="/explore" className="hero-search">
            <Search size={19} aria-hidden="true" />
            <label className="sr-only" htmlFor="atlas-search">
              Search equipment, countries, and topics
            </label>
            <input
              id="atlas-search"
              name="q"
              placeholder="Try “aircraft carrier” or “India”"
            />
            <button type="submit">
              Search the library <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
          <nav className="hero-quicklinks" aria-label="Useful starting points">
            <span>Start with</span>
            <Link href="/countries">country profiles</Link>
            <Link href="/geopolitics">geopolitics</Link>
            <Link href="/history">military history</Link>
          </nav>
        </div>
        {featuredCarrier?.imageSourceUrl && (
          <p className="hero-image-credit">
            Photo: {featuredCarrier.imageCredit}.{" "}
            <a href={featuredCarrier.imageSourceUrl} target="_blank" rel="noreferrer">
              View source
            </a>
          </p>
        )}
      </section>

      <section className="section-block intro-block">
        <div className="intro-lead">
          <div className="section-kicker">WHY THIS ATLAS EXISTS</div>
          <h2>
            A name is a start.
            <br />
            <span>Context is the useful part.</span>
          </h2>
        </div>
        <div className="intro-copy">
          <p>
            A platform, a budget figure, a border or a treaty can mean very
            different things on its own. These pages put the basic facts beside
            the history, geography and sources that help explain them.
          </p>
          <Link href="/explore" className="text-link">
            Search the reference library <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="atlas-stat-grid section-block" aria-label="Atlas contents">
        <div className="atlas-stat">
          <strong>{equipment.length}</strong>
          <span>Equipment profiles</span>
        </div>
        <div className="atlas-stat">
          <strong>{countries.length}</strong>
          <span>Country profiles</span>
        </div>
        <div className="atlas-stat">
          <strong>{articles.length}</strong>
          <span>Written explainers</span>
        </div>
        <div className="atlas-stat">
          <strong>{lessonCount}</strong>
          <span>Short lessons</span>
        </div>
      </section>

      <WhatsNewSection />

      <section className="section-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">THE REFERENCE LIBRARY</div>
            <h2>Pick a subject</h2>
            <p>Start broad, then open a record for its sources and details.</p>
          </div>
          <Link href="/explore" className="secondary-link">
            Search all records <ArrowRight size={15} />
          </Link>
        </div>
        <div className="domain-grid">
          {categories.map((category, index) => (
            <Link
              href={category.href}
              key={category.title}
              className={`domain-card domain-${index}`}
            >
              <Image
                src={category.image}
                alt=""
                fill
                sizes="(max-width: 700px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
              />
              <div className="domain-overlay" />
              <div className="domain-content">
                <span>{category.count}</span>
                <h3>{category.title}</h3>
                <p>{category.desc}</p>
                <b aria-hidden="true">
                  <ArrowUpRight size={18} />
                </b>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="country-feature section-block">
        <div className="country-feature-bg" aria-hidden="true">
          {countries.map((country) => (
            <span className="country-feature-panel" key={country.slug}>
              <Image src={country.image} alt="" fill sizes="25vw" />
            </span>
          ))}
        </div>
        <div className="country-feature-content">
          <div className="section-kicker light-kicker">FOUR COUNTRY PROFILES</div>
          <div className="country-feature-title">
            <h2>
              More than an
              <br />
              <em>equipment count.</em>
            </h2>
          </div>
          <p>
            Read about geography, public institutions, the economy and defence
            policy together. Inventory figures are estimates, dated and linked
            to their sources.
          </p>
          <Link href="/countries" className="light-button">
            Compare the country profiles <ArrowRight size={16} />
          </Link>
        </div>
        <nav className="country-profile-list" aria-label="Country profiles">
          {countries.map((country) => (
            <Link href={`/country/${country.slug}`} key={country.slug}>
              <span aria-hidden="true">{country.flag}</span>
              <span>{country.name}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">EQUIPMENT RECORDS</div>
            <h2>Read the platform file</h2>
            <p>Images, service history, broad role and publicly available figures.</p>
          </div>
          <Link href="/explore" className="secondary-link">
            Find a platform <ArrowRight size={15} />
          </Link>
        </div>
        <div className="card-grid">
          {equipment.slice(0, 3).map((item) => (
            <EquipmentCard item={item} key={item.slug} />
          ))}
        </div>
      </section>

      <section className="section-block split-feature">
        {featuredAircraft && (
          <figure className="future-visual editorial-figure">
            <Image
              src={featuredAircraft.image}
              alt={featuredAircraft.imageAlt}
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
            <figcaption>{featuredAircraft.name} · equipment profile</figcaption>
          </figure>
        )}
        <div className="split-feature-copy">
          <div className="section-kicker">FUTURE TECHNOLOGY</div>
          <h2>New systems. Old questions of control.</h2>
          <p>
            Read about autonomy, drones, cyber security and space systems without
            treating a prototype as a fielded capability or a prediction as a
            fact.
          </p>
          <p className="editorial-pull">
            Who checks the system&apos;s output? Who is responsible when it is
            wrong?
          </p>
          <Link href="/future-warfare" className="primary-button">
            Read the technology briefings <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="simulation-feature section-block">
        <div className="simulation-feature-head">
          <div>
            <div className="section-kicker light-kicker">FICTIONAL SCENARIOS</div>
            <h2>A simulation is not a forecast.</h2>
            <p>
              These short exercises ask you to make decisions with incomplete
              information. They are teaching tools, not operational advice or
              predictions about real crises.
            </p>
            <Link href="/simulation" className="light-button">
              Choose a scenario <ArrowRight size={16} />
            </Link>
          </div>
          <div className="simulation-note">
            <Cpu size={22} aria-hidden="true" />
            <span>{scenarios.length} fictional scenarios</span>
            <strong>Built around uncertainty, communication and civilian risk.</strong>
          </div>
        </div>
        {featuredScenario && (
          <Link
            href={`/simulation/${featuredScenario.slug}`}
            className="simulation-featured-link"
          >
            <span>Start here · {featuredScenario.category}</span>
            <strong>{featuredScenario.title}</strong>
            <span>{featuredScenario.summary}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        )}
      </section>

      <section className="scope-contact section-block">
        <div className="scope-note">
          <div className="section-kicker">A NOTE ON SCOPE</div>
          <h2>Useful context, not a live operational picture.</h2>
          <p>
            This is a public-source reference. Inventory numbers can differ
            between sources, and the atlas does not track current deployments,
            readiness or targeting.
          </p>
        </div>
        <div className="contact-note">
          <div className="section-kicker">SPOTTED AN ERROR?</div>
          <h2>Send the source, too.</h2>
          <p>
            Corrections are easier to check when you include the page and the
            evidence behind the change.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Global%20Defence%20Atlas%20correction`}
            className="primary-button"
          >
            Email a correction <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
