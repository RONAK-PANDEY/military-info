import type { Metadata } from "next";
import LayoutShell from "@/components/LayoutShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Global Defence Atlas | Military Knowledge & Geopolitics",
  description: "A visual educational atlas of military technology, countries, geopolitics, history, future security and strategic decision-making.",
  applicationName: "Global Defence Atlas",
  keywords: ["military encyclopedia", "geopolitics", "defence technology", "military history", "country profiles", "AI warfare education"],
  openGraph: {
    title: "Global Defence Atlas | Military Knowledge & Geopolitics",
    description: "Explore military technology, country profiles, operations, geopolitics, and autonomous systems.",
    type: "website",
    siteName: "Global Defence Atlas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Defence Atlas | Military Knowledge & Geopolitics",
    description: "Explore military technology, country profiles, operations, geopolitics, and autonomous systems.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><LayoutShell>{children}</LayoutShell></body></html>;
}
