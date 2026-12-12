import Link from "next/link";
import { Search } from "lucide-react";
export default function NotFound(){return <section className="empty-state" style={{margin:"90px auto",maxWidth:600,padding:30}}><Search size={30}/><h3>Page not found</h3><p>The entry may not exist in this starter library yet.</p><Link href="/explore" className="primary-button">Explore the atlas</Link></section>}
