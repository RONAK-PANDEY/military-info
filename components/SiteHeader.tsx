"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Menu, X, Globe2, ChevronDown } from "lucide-react";

const nav = [
  { label: "Explore", href: "/explore" },
  { label: "Know your country", href: "/countries" },
  { label: "Geopolitics", href: "/geopolitics" },
  { label: "History", href: "/history" },
  { label: "Future warfare", href: "/future-warfare" },
  { label: "Simulation lab", href: "/simulation" },
  { label: "Learn", href: "/learning" }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  function search(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/explore?q=${encodeURIComponent(query.trim())}`);
    setMobileOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Global Defence Atlas home">
          <span className="brand-mark"><Globe2 size={22} strokeWidth={1.8}/></span>
          <span className="brand-copy"><strong>GLOBAL DEFENCE</strong><small>KNOWLEDGE ATLAS</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => <Link key={item.href} href={item.href} className={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/")) ? "active" : ""}>{item.label}</Link>)}
        </nav>
        <div className="header-actions">
          <form className="header-search" onSubmit={search}>
            <Search size={16}/>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search atlas..." aria-label="Search the atlas"/>
            <kbd>↵</kbd>
          </form>
          <button className="mobile-menu-button" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
        </div>
      </div>
      {mobileOpen && <div className="mobile-nav">
        <form className="mobile-search" onSubmit={search}><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search equipment, countries, topics..."/><button type="submit">Search</button></form>
        {nav.map((item) => <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>{item.label}<ChevronDown size={15}/></Link>)}
      </div>}
    </header>
  );
}
