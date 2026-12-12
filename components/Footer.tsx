import Link from "next/link";
import { Globe2, ShieldCheck } from "lucide-react";

export default function Footer() {
  const buildDate = new Date(process.env.NEXT_PUBLIC_SITE_UPDATED_AT || new Date().toISOString());
  const formatted = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(buildDate);
  return <footer className="site-footer">
    <div className="footer-top">
      <div className="footer-brand"><span className="brand-mark"><Globe2 size={21}/></span><div><strong>GLOBAL DEFENCE ATLAS</strong><p>Military knowledge. Global context. Better understanding.</p></div></div>
      <div className="footer-links"><Link href="/explore">Explore</Link><Link href="/countries">Countries</Link><Link href="/simulation">Simulation lab</Link><Link href="/learning">Learning centre</Link></div>
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} Global Defence Atlas · Educational reference platform</span>
      <span className="updated-pill"><span className="live-dot"/> Site updated: {formatted}</span>
    </div>
    <div className="footer-note"><ShieldCheck size={14}/> Educational content only. Equipment pages describe publicly documented history and characteristics; simulations are fictional and focused on risk reduction and civilian protection.</div>
  </footer>;
}
