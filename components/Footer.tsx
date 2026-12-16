import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { siteUpdatedAt } from "@/lib/data";
import { CONTACT_EMAIL } from "@/lib/site-config";

export default function Footer() {
  const updatedDate = new Date(`${siteUpdatedAt}T00:00:00Z`);
  const formatted = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(updatedDate);

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">G</span>
          <div>
            <strong>GLOBAL DEFENCE ATLAS</strong>
            <p>Public sources. Dated claims. Room for uncertainty.</p>
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/explore">Reference library</Link>
          <Link href="/countries">Country profiles</Link>
          <Link href="/simulation">Scenarios</Link>
          <Link href="/learning">Lessons</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>Email the editor</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Global Defence Atlas</span>
        <span className="updated-pill">
          <span className="live-dot" /> Content reviewed through {formatted}
        </span>
      </div>
      <div className="footer-note">
        <ShieldCheck size={14} />
        Educational reference only. Estimates are not live inventories; scenarios
        are fictional.
      </div>
    </footer>
  );
}
