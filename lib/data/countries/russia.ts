import type { Country } from "@/lib/types";

export const russia: Country = {
  slug: "russia",
  name: "Russian Federation",
  region: "Eastern Europe & Northern Asia",
  capital: "Moscow",
  government: "Federal semi-presidential republic",
  currency: "Russian ruble (RUB)",
  languages: "Russian (official)",
  overview: "Spanning eleven time zones across Eurasia, Russia maintains a large nuclear triad, extensive Arctic and Northern Sea Route infrastructure, and a major defence-industrial base.",
  image: "/images/equipment/t-90-bhishma.jpg",
  flag: "🇷🇺",
  neighbours: ["China", "Kazakhstan", "Mongolia", "Belarus", "Finland", "Norway", "Georgia", "Azerbaijan", "Ukraine"],
  keyMetrics: [
    { label: "Population", value: "Approx. 146 million", year: "2024" },
    { label: "Land area", value: "17.1 million km²", year: "2024" },
    { label: "Active military", value: "Approx. 1.32 million", year: "2024" },
  ],
  inventory: [
    { category: "Main battle tanks", value: "Several thousand held; readiness varies", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Published totals mix active formations, stored equipment and losses." },
    { category: "Combat aircraft", value: "Approximately 1,500+", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Across VKS and naval aviation; availability and losses vary." },
    { category: "Naval vessels", value: "Over 280 in Russian fleet", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Includes auxiliary and coastal vessels depending on classification." },
    { category: "Nuclear warheads", value: "Approximately 5,459 total inventory", year: "January 2025 estimate", source: "SIPRI Yearbook 2025", sourceUrl: "https://www.sipri.org/yearbook", note: "Includes deployed and reserve categories; not a real-time operational count." },
  ],
  serviceBranches: [
    { name: "Russian Ground Forces", role: "Mechanised, armoured, artillery, and air-defence formations." },
    { name: "Russian Aerospace Forces (VKS)", role: "Tactical aviation, long-range strategic bombers, space, and air/missile defence." },
    { name: "Russian Navy (VMF)", role: "Northern, Pacific, Baltic, and Black Sea Fleets, including SSBN nuclear deterrence." },
    { name: "Strategic Missile Forces (RVSN)", role: "Land-based intercontinental ballistic missile (ICBM) triad leg." },
  ],
  sections: [
    {
      title: "Geography & Arctic Posture",
      summary: "The world's largest country by land area, bordering the Arctic, Pacific, Baltic, and Black Seas.",
      bullets: [
        "Northern Sea Route (NSR) supported by nuclear-powered icebreakers",
        "Kola Peninsula and Kamchatka serve as primary SSBN strategic bastions",
      ],
    },
    {
      title: "Defence Industry & Cooperation",
      summary: "Major exporter of air-defence, aerospace, naval, and armoured systems.",
      bullets: [
        "Special and Privileged Strategic Partnership with India (BrahMos, S-400, Su-30MKI, AK-203)",
        "Strategic 'no limits' partnership with China across energy, trade, and joint exercises",
      ],
    },
  ],
  updatedAt: "2026-12-16",
  sources: [
    { label: "IISS – Military Balance", url: "https://www.iiss.org/" },
    { label: "SIPRI", url: "https://www.sipri.org/" },
  ],
};
