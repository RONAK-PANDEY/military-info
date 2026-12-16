import type { Metadata, Viewport } from "next";
import LayoutShell from "@/components/LayoutShell";
import StructuredData from "@/components/StructuredData";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Global Defence Atlas | Public-source defence reference",
  description: "Read sourced equipment profiles, four country briefings, military history and geopolitics. Dates, estimates and uncertainty stay visible.",
  applicationName: "Global Defence Atlas",
  keywords: ["military equipment reference", "public-source defence research", "geopolitics", "military history", "country profiles"],
  icons: { icon: "/icon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Global Defence Atlas | Public-source defence reference",
    description: "Sourced equipment profiles, four country briefings, military history and geopolitics, with dates and estimates clearly marked.",
    type: "website",
    siteName: "Global Defence Atlas",
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Defence Atlas | Public-source defence reference",
    description: "Sourced equipment profiles, four country briefings, military history and geopolitics, with dates and estimates clearly marked.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4ed" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Global Defence Atlas",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Global Defence Atlas",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    potentialAction: {
      "@type": "SearchAction",
      target: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/explore?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem("atlas-theme");var d=s||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=d==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}})();`,
          }}
        />
      </head>
      <body>
        <StructuredData data={[organization, website]} />
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
