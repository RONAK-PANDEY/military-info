import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Shield, Clock3, ImageIcon } from "lucide-react";
import type { Country, Equipment, Scenario } from "@/lib/data";

export function EquipmentCard({ item }: { item: Equipment }) {
  return <Link href={`/equipment/${item.slug}`} className="atlas-card equipment-card">
    <div className="card-image-wrap"><Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 700px) 50vw, 33vw" style={{ objectFit: "cover" }}/><span className="card-category">{item.category}</span></div>
    <div className="card-body"><h3>{item.name}</h3><p>{item.description}</p><div className="card-meta"><span>{item.origin}</span><span><ArrowUpRight size={15}/></span></div></div>
  </Link>;
}

export function CountryCard({ country }: { country: Country }) {
  const imageAlt =
    country.gallery?.find((image) => image.src === country.image)?.alt ??
    `${country.name} country profile image`;

  return <Link href={`/country/${country.slug}`} className="atlas-card country-card">
    <div className="card-image-wrap country-image"><Image src={country.image} alt={imageAlt} fill sizes="(max-width: 700px) 50vw, 33vw" style={{ objectFit: "cover" }}/><span className="flag-bubble" aria-hidden="true">{country.flag}</span></div>
    <div className="card-body"><div className="country-sub"><MapPin size={13}/>{country.region}</div><h3>{country.name}</h3><p>{country.overview}</p><div className="card-meta"><span>Capital: {country.capital}</span><ArrowUpRight size={15}/></div></div>
  </Link>;
}

export function ScenarioCard({ scenario }: { scenario: Scenario }) {
  const imageAlt = scenario.imageAlt ?? `Illustrative image for ${scenario.title}`;

  return <Link href={`/simulation/${scenario.slug}`} className="atlas-card scenario-card">
    <div className="card-image-wrap"><Image src={scenario.image} alt={imageAlt} fill sizes="(max-width: 700px) 50vw, 33vw" style={{objectFit:"cover"}}/><span className="card-category">Fictional exercise</span></div>
    <div className="card-body"><div className="country-sub"><Shield size={13}/>{scenario.category}</div><h3>{scenario.title}</h3><p>{scenario.summary}</p><div className="card-meta"><span><Clock3 size={13}/>{scenario.duration} · {scenario.difficulty}</span><ArrowUpRight size={15}/></div></div>
  </Link>;
}

export function ImageTile({ image, title, desc, href }: { image: string; title: string; desc: string; href: string }) {
  return <Link href={href} className="image-tile"><Image src={image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" style={{objectFit:"cover"}}/><div className="image-tile-shade"/><div className="image-tile-text"><span>{desc}</span><h3>{title}</h3><ArrowUpRight size={17}/></div></Link>;
}
