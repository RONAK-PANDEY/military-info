"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, Menu, X, ChevronDown, Moon, Sun } from "lucide-react";

const nav = [
  { label: "Reference", href: "/explore" },
  { label: "Countries", href: "/countries" },
  { label: "Geopolitics", href: "/geopolitics" },
  { label: "History", href: "/history" },
  { label: "Future tech", href: "/future-warfare" },
  { label: "Scenarios", href: "/simulation" },
  { label: "Lessons", href: "/learning" }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const saved = window.localStorage.getItem("atlas-theme");
    const preferredDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextTheme = saved === "dark" || saved === "light"
      ? saved
      : preferredDark
        ? "dark"
        : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("atlas-theme", nextTheme);
  }

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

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
          <span className="brand-mark" aria-hidden="true">G</span>
          <span className="brand-copy"><strong>GLOBAL DEFENCE</strong><small>KNOWLEDGE ATLAS</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/"));
            return <Link key={item.href} href={item.href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>{item.label}</Link>;
          })}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>}
          </button>
          <form className="header-search" onSubmit={search}>
            <Search size={16}/>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the library" aria-label="Search the reference library"/>
            <kbd>↵</kbd>
          </form>
          <button className="mobile-menu-button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
        </div>
      </div>
      {mobileOpen && <div className="mobile-nav" id="mobile-navigation">
        <form className="mobile-search" onSubmit={search}><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search equipment, countries, topics..." aria-label="Search the reference library"/><button type="submit">Search records</button></form>
        {nav.map((item) => <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>{item.label}<ChevronDown size={15}/></Link>)}
      </div>}
    </header>
  );
}
