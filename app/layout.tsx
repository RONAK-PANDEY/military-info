import type { Metadata, Viewport } from "next";
import LayoutShell from "@/components/LayoutShell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Global Defence Atlas | Military Knowledge & Geopolitics",
  description: "A visual educational atlas of military technology, countries, geopolitics, history, future security and strategic decision-making.",
  applicationName: "Global Defence Atlas",
  keywords: ["military encyclopedia", "geopolitics", "defence technology", "military history", "country profiles", "AI warfare education"],
  icons: { icon: "/icon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Global Defence Atlas | Military Knowledge & Geopolitics",
    description: "Explore military technology, country profiles, operations, geopolitics, and autonomous systems.",
    type: "website",
    siteName: "Global Defence Atlas",
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Defence Atlas | Military Knowledge & Geopolitics",
    description: "Explore military technology, country profiles, operations, geopolitics, and autonomous systems.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#12243a" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem("atlas-theme");var d=s||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=d==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}})();`,
          }}
        />
      </head>
      <body><LayoutShell>{children}</LayoutShell></body>
    </html>
  );
}
