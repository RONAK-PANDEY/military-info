import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Camera, Globe2, Ruler, ShieldCheck } from "lucide-react";
import { equipment } from "@/lib/data";
import { EquipmentCard } from "@/components/Cards";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = equipment.find((entry) => entry.slug === slug);
  if (!item) return { title: "Equipment profile not found" };
  return {
    title: `${item.name} | Global Defence Atlas`,
    description: item.description,
    alternates: { canonical: `/equipment/${item.slug}` },
    openGraph: { title: item.name, description: item.description, type: "article", images: [{ url: item.image, alt: item.imageAlt }] },
  };
}

export function generateStaticParams() {
  return equipment.map((item) => ({ slug: item.slug }));
}

export default async function EquipmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = equipment.find((entry) => entry.slug === slug);
  if (!item) notFound();

  const related = equipment
    .filter(
      (entry) =>
        entry.slug !== item.slug &&
        (entry.category === item.category ||
          item.related.some((tag) => entry.related.includes(tag)))
    )
    .slice(0, 3);

  return (
    <>
      <div className="detail-topline">
        <Link href="/explore">
          <ArrowLeft size={15} /> Back to explore
        </Link>
        <span>
          {item.category} / {item.type}
        </span>
      </div>

      <section className="object-hero">
        <div className="object-hero-image">
          <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 920px) 100vw, 55vw" priority style={{objectFit:"cover"}} />
          <div className="object-image-gradient" />
          <span className="image-caption">
            <Camera size={13} />
            {item.imageCredit}
          </span>
        </div>
        <div className="object-hero-copy">
          <div className="section-kicker">EQUIPMENT PROFILE</div>
          <span className="object-category">
            {item.category} · {item.type}
          </span>
          <h1>{item.name}</h1>
          <p>{item.description}</p>
          <div className="object-location">
            <span>COUNTRY / ORIGIN</span>
            <strong>{item.origin}</strong>
          </div>
          <div className="object-header-meta">
            <span>
              <CalendarDays size={15} /> Introduced: {item.introduced}
            </span>
            <span>
              <Ruler size={15} /> Weight: {item.weight}
            </span>
          </div>
        </div>
      </section>

      <section className="section-block object-content">
        <div className="object-main">
          <div className="section-heading small-heading">
            <div>
              <div className="section-kicker">AT A GLANCE</div>
              <h2>Quick facts</h2>
            </div>
            <span className="updated-tag">Updated {item.updatedAt}</span>
          </div>
          <div className="fact-grid">
            {item.quickFacts.map((f) => (
              <div className="fact-card" key={f.label}>
                <span>{f.label}</span>
                <strong>{f.value}</strong>
              </div>
            ))}
          </div>

          <div className="content-panel">
            <div className="section-kicker">OPERATIONAL ROLE</div>
            <h2>Service context</h2>
            <p>{item.role}</p>
            <div className="context-note">
              <ShieldCheck size={16} />
              <span>
                {item.imageNote ||
                  (item.imageSourceUrl
                    ? `Archival photograph (${item.imageLicense || "Public / CC"}).`
                    : "Archival photograph for identification and historical reference.")}
              </span>
            </div>
          </div>

          <div className="content-panel">
            <div className="section-kicker">DEVELOPMENT &amp; SERVICE</div>
            <h2>History</h2>
            <p style={{ lineHeight: 1.75 }}>{item.history}</p>
            <div className="timeline-row">
              <div>
                <b>Service entry</b>
                <span>{item.introduced}</span>
              </div>
              <div className="timeline-line" />
              <div>
                <b>Evolution</b>
                <span>{item.variants.length} documented variants</span>
              </div>
            </div>
          </div>

          <div className="content-panel">
            <div className="section-kicker">TECHNICAL DATA</div>
            <h2>Specifications</h2>
            <div className="spec-table">
              {item.specifications.map((s) => (
                <div key={s.label}>
                  <span>{s.label}</span>
                  <strong>{s.value}</strong>
                </div>
              ))}
            </div>
            <p className="micro-note">
              Figures reflect publicly documented configurations and vary across production blocks and
              upgrades. Unconfirmed parameters are marked accordingly.
            </p>
          </div>

          <div className="content-panel">
            <div className="section-kicker">VARIANTS &amp; FAMILY</div>
            <h2>Related versions</h2>
            <div className="tag-list">
              {item.variants.map((v) => (
                <span key={v}>{v}</span>
              ))}
            </div>
          </div>

          {item.operators && item.operators.length > 0 && (
            <div className="content-panel">
              <div className="section-kicker">PRIMARY OPERATORS</div>
              <h2>Service adoption</h2>
              <div className="tag-list">
                {item.operators.map((op) => (
                  <span key={op}>{op}</span>
                ))}
              </div>
            </div>
          )}

          <div className="content-panel">
            <div className="section-kicker">REFERENCES</div>
            <h2>Sources &amp; media attribution</h2>
            <div className="source-list">
              {item.sources.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
                  {s.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
              {item.imageSourceUrl && (
                <a href={item.imageSourceUrl} target="_blank" rel="noreferrer">
                  Image source ({item.imageLicense || "Commons"})
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
            <p className="micro-note">Last reviewed {item.updatedAt}.</p>
          </div>
        </div>

        <aside className="object-sidebar">
          <div className="sidebar-card">
            <span className="section-kicker">PROFILE DETAILS</span>
            <div>
              <small>Manufacturer</small>
              <strong>{item.manufacturer}</strong>
            </div>
            <div>
              <small>Country / origin</small>
              <strong>{item.origin}</strong>
            </div>
            <div>
              <small>Introduced</small>
              <strong>{item.introduced}</strong>
            </div>
            <div>
              <small>Category</small>
              <strong>{item.category}</strong>
            </div>
            {item.operators && item.operators.length > 0 && (
              <div>
                <small>
                  <Globe2 size={12} /> Key operators
                </small>
                <strong>{item.operators.slice(0, 4).join(", ")}</strong>
              </div>
            )}
            <Link href="/countries" className="sidebar-link">
              Explore USA, China &amp; India <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="sidebar-card muted-sidebar">
            <strong>Broader context</strong>
            <p>
              Compare how geography, industrial base, and doctrine shape equipment across the
              United States, China, and India.
            </p>
            <Link href="/learning">
              Visit learning centre <ArrowUpRight size={14} />
            </Link>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="section-block related-block">
          <div className="section-heading">
            <div>
              <div className="section-kicker">KEEP EXPLORING</div>
              <h2>Related entries</h2>
            </div>
            <Link href="/explore" className="secondary-link">
              Full library <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="card-grid">
            {related.map((entry) => (
              <EquipmentCard key={entry.slug} item={entry} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
