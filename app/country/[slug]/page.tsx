import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Globe2,
  Landmark,
  MapPin,
  Shield,
  Users,
} from "lucide-react";
import { countries } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const country = countries.find((entry) => entry.slug === slug);
  if (!country) return { title: "Country profile not found" };
  const imageAlt =
    country.gallery?.find((image) => image.src === country.image)?.alt ??
    `${country.name} country profile image`;
  return {
    title: `${country.name} | Country Profile`,
    description: country.overview,
    alternates: { canonical: `/country/${country.slug}` },
    openGraph: { title: `${country.name} | Global Defence Atlas`, description: country.overview, type: "article", images: [{ url: country.image, alt: imageAlt }] },
  };
}

export function generateStaticParams() {
  return countries.map((country) => ({ slug: country.slug }));
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = countries.find((c) => c.slug === slug);
  if (!country) notFound();
  const imageAlt =
    country.gallery?.find((image) => image.src === country.image)?.alt ??
    `${country.name} country profile image`;

  return (
    <>
      <div className="detail-topline">
        <Link href="/countries">
          <ArrowLeft size={15} /> All country profiles
        </Link>
        <span>Country profile / {country.region}</span>
      </div>

      <section className="country-profile-hero">
        <Image src={country.image} alt={imageAlt} fill sizes="100vw" priority style={{objectFit:"cover"}} />
        <div className="country-profile-overlay" />
        <div className="country-profile-copy">
          <div className="country-flag-large">{country.flag}</div>
          <div className="section-kicker light-kicker">
            COUNTRY PROFILE · {country.region.toUpperCase()}
          </div>
          <h1>{country.name}</h1>
          <p>{country.overview}</p>
          <span className="country-date">Profile updated {country.updatedAt}</span>
        </div>
      </section>

      <section className="section-block country-profile-content">
        <div className="country-facts-row">
          <div>
            <span>Capital</span>
            <strong>{country.capital}</strong>
          </div>
          <div>
            <span>Government</span>
            <strong>{country.government}</strong>
          </div>
          <div>
            <span>Currency</span>
            <strong>{country.currency}</strong>
          </div>
          <div>
            <span>Languages</span>
            <strong>{country.languages}</strong>
          </div>
        </div>

        {country.keyMetrics && country.keyMetrics.length > 0 && (
          <div className="country-metrics-grid">
            {country.keyMetrics.map((metric) => (
              <div className="country-metric-card" key={metric.label}>
                <small>{metric.label}</small>
                <strong>{metric.value}</strong>
                <span>Reported: {metric.year}</span>
              </div>
            ))}
          </div>
        )}

        {country.inventory && country.inventory.length > 0 && (
          <section className="country-inventory" aria-labelledby="inventory-heading">
            <div className="section-heading small-heading">
              <div>
                <div className="section-kicker">PUBLIC FORCE ESTIMATE</div>
                <h2 id="inventory-heading">Military inventory snapshot</h2>
                <p>Public estimates change by source, reporting date and what each country counts.</p>
              </div>
            </div>
            <div className="inventory-grid">
              {country.inventory.map((item) => (
                <article className="inventory-card" key={item.category}>
                  <span>{item.category}</span>
                  <strong>{item.value}</strong>
                  <small>{item.year}</small>
                  {item.note && <p>{item.note}</p>}
                  <a href={item.sourceUrl} target="_blank" rel="noreferrer">Source: {item.source}<ArrowUpRight size={13}/></a>
                </article>
              ))}
            </div>
            <p className="micro-note">These are educational reference estimates, not a live order-of-battle or real-time readiness count. “Operational”, “battle force”, “held” and “inventory” may mean different things across sources.</p>
          </section>
        )}

        <div className="country-layout">
          <div className="country-sections">
            {country.sections.map((section, i) => (
              <article className="country-section-card" key={section.title}>
                <div className="country-section-number">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="country-section-main">
                  <h2>{section.title}</h2>
                  <p>{section.summary}</p>
                  <ul>
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}

            {country.serviceBranches && country.serviceBranches.length > 0 && (
              <article className="country-section-card">
                <div className="country-section-number">
                  {String(country.sections.length + 1).padStart(2, "0")}
                </div>
                <div className="country-section-main">
                  <h2>Armed service branches</h2>
                  <p>
                    Overview of the principal military and maritime security branches within{" "}
                    {country.name}&apos;s defence establishment.
                  </p>
                  <div className="branch-grid">
                    {country.serviceBranches.map((branch) => (
                      <div className="branch-card" key={branch.name}>
                        <strong>{branch.name}</strong>
                        <p>{branch.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            )}

            {country.gallery && country.gallery.length > 0 && (
              <article className="country-section-card">
                <div className="country-section-number">
                  {String(country.sections.length + 2).padStart(2, "0")}
                </div>
                <div className="country-section-main">
                  <h2>Equipment pictured</h2>
                  <div className="country-gallery-grid">
                    {country.gallery.map((item) => (
                      <figure className="country-gallery-card" key={item.src}>
                        <Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw" style={{objectFit:"cover"}} />
                        <figcaption>
                          <span>{item.caption}</span>
                          {item.credit && item.sourceUrl && (
                            <a href={item.sourceUrl} target="_blank" rel="noreferrer">
                              Photo credit: {item.credit}
                            </a>
                          )}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </article>
            )}
          </div>

          <aside className="country-sidebar">
            <div className="sidebar-card">
              <span className="section-kicker">COUNTRY SNAPSHOT</span>
              <div>
                <small>
                  <MapPin size={13} /> Region
                </small>
                <strong>{country.region}</strong>
              </div>
              <div>
                <small>
                  <Landmark size={13} /> Capital
                </small>
                <strong>{country.capital}</strong>
              </div>
              <div>
                <small>
                  <Users size={13} /> Government
                </small>
                <strong>{country.government}</strong>
              </div>
              <div>
                <small>
                  <Globe2 size={13} /> Neighbours
                </small>
                <strong>{country.neighbours.join(", ")}</strong>
              </div>
              <div>
                <small>
                  <Shield size={13} /> Defence
                </small>
                <strong>
                  {country.serviceBranches
                    ? `${country.serviceBranches.length} documented service branches`
                    : "Read about armed forces and public defence policy"}
                </strong>
              </div>
            </div>
            <div className="sidebar-card muted-sidebar">
              <BookOpen size={18} />
              <strong>Continue learning</strong>
              <p>Compare USA, China, and India side-by-side or explore related equipment.</p>
              <Link href="/countries">
                Compare countries <ArrowUpRight size={14} />
              </Link>
            </div>
          </aside>
        </div>

        <div className="content-panel country-source-panel">
          <div className="section-kicker">OFFICIAL INFORMATION</div>
          <h2>Sources and government links</h2>
          <div className="source-list">
            {country.sources.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
                {s.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
          <p className="micro-note">
            This profile provides an educational overview grounded in public official sources. For
            current laws, officials, defence inventory, and economic figures, consult the linked
            official sources and note each reporting year.
          </p>
        </div>
      </section>
    </>
  );
}
