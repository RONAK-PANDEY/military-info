import type { Country } from "@/lib/types";

export const unitedStates: Country = {
  slug: "united-states",
  name: "United States",
  region: "North America",
  capital: "Washington, D.C.",
  government: "Federal presidential constitutional republic",
  currency: "United States Dollar (USD)",
  languages: "English (de facto national language; no single federal official language)",
  flag: "🇺🇸",
  image: "/images/countries/usa-hero.jpg",
  neighbours: ["Canada", "Mexico"],
  overview:
    "The United States is a federal constitutional republic spanning continental North America, Alaska, Hawaii, and overseas territories. It combines a highly diversified technology and services economy with global diplomatic alliances, extensive maritime and aerospace reach, and a large research and defence-industrial ecosystem.",
  updatedAt: "2026-12-12",
  keyMetrics: [
    { label: "Population (est.)", value: "~340 million", year: "2024, US Census Bureau" },
    { label: "Nominal GDP (est.)", value: "~$29.2 trillion", year: "2024, IMF / BEA" },
    { label: "Active Military Personnel", value: "~1.30 million", year: "2025–2026, US DoD" },
    { label: "Defence Outlays (FY)", value: "~$886B–$895B", year: "FY2024–2025, US DoD / NDAA" },
  ],
  inventory: [
    { category: "Main battle tanks", value: "Approximately 2,100 operational", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "US forces also hold additional stored and reserve vehicles." },
    { category: "Combat aircraft", value: "Approximately 2,500+", year: "2025 estimate", source: "US Air Force / IISS", sourceUrl: "https://www.af.mil/About-Us/Fact-Sheets/", note: "Across USAF, Navy, Marine Corps and reserve components." },
    { category: "Naval vessels", value: "Approximately 290 battle force", year: "2025", source: "US Naval Vessel Register / Navy", sourceUrl: "https://www.nvr.navy.mil/", note: "Counts commissioned battle-force ships and are revised continuously." },
    { category: "Nuclear warheads", value: "Approximately 5,177 total inventory", year: "January 2025 estimate", source: "Federation of American Scientists / SIPRI", sourceUrl: "https://www.sipri.org/yearbook", note: "Includes deployed and reserve stockpile categories; not a current operational count." },
    { category: "Attack helicopters", value: "Approximately 900+", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Includes Army, Navy and Marine Corps types across variants." },
  ],
  serviceBranches: [
    { name: "United States Army", role: "Land warfare, ground force readiness, armoured and airborne formations, and expeditionary logistics." },
    { name: "United States Navy", role: "Maritime security, carrier strike groups, undersea deterrence, and sea-lane protection across global oceans." },
    { name: "United States Air Force", role: "Air superiority, strategic airlift, aerial refuelling, global strike, and air-domain command." },
    { name: "United States Marine Corps", role: "Expeditionary amphibious operations, rapid crisis response, and maritime littoral support." },
    { name: "United States Space Force", role: "Space domain awareness, satellite navigation (GPS), missile warning, and orbital resilience." },
    { name: "United States Coast Guard", role: "Maritime law enforcement, search and rescue, port security, and Arctic/coastal operations." },
  ],
  gallery: [
    {
      src: "/images/countries/usa-hero.jpg",
      alt: "United States Capitol and Washington, D.C. at twilight",
      caption: "Washington, D.C. National Mall and the US Capitol at twilight.",
    },
    {
      src: "/images/countries/usa-space-maritime.jpg",
      alt: "US aerospace launch infrastructure and Pacific maritime logistics",
      caption: "Pacific coastal space launch complex and naval carrier strike logistics.",
    },
  ],
  sections: [
    {
      title: "Geography, borders and maritime frontages",
      summary:
        "The United States spans the central North American continent between the Atlantic and Pacific Oceans, alongside Alaska in the Arctic and Hawaii in the central Pacific.",
      bullets: [
        "Land borders with Canada (8,891 km, longest undefended international border) and Mexico (3,145 km)",
        "Extensive coastlines on the Atlantic Ocean, Pacific Ocean, Gulf of Mexico, and Arctic Ocean",
        "Major river basins including the Mississippi-Missouri, Columbia, and Colorado systems",
        "Diverse climate zones from Arctic tundra in Alaska to subtropical islands and arid plateaus",
      ],
    },
    {
      title: "History and constitutional development",
      summary:
        "Founded following the American Revolution and the 1787 Constitution, the United States expanded across North America and became a central participant in twentieth- and twenty-first-century global institutions.",
      bullets: [
        "Declaration of Independence (1776) and ratification of the US Constitution (1788)",
        "Civil War (1861–1865) and constitutional amendments abolishing slavery and expanding civil rights",
        "Major industrial and scientific mobilisation during the First and Second World Wars",
        "Post-1945 role in establishing the United Nations, Bretton Woods institutions, and NATO",
      ],
    },
    {
      title: "Government and institutions",
      summary:
        "A federal constitutional republic dividing authority among three co-equal federal branches and fifty state governments.",
      bullets: [
        "Executive branch led by the President as head of state, head of government, and Commander-in-Chief",
        "Bicameral Congress: 100-member Senate and 435-member House of Representatives",
        "Independent federal judiciary led by the Supreme Court of the United States",
        "Civilian control of the armed forces enshrined in constitutional law and statutory oversight",
      ],
    },
    {
      title: "Society and human capital",
      summary:
        "A diverse population of roughly 340 million (2024 est.) supported by major research universities, metropolitan hubs, and federal-state public services.",
      bullets: [
        "Extensive higher-education and national laboratory network driving basic and applied research",
        "High urbanisation across coastal and interior metropolitan corridors",
        "Pluralistic civic institutions, independent media, and state-level governance diversity",
      ],
    },
    {
      title: "Economy, finance and industrial base",
      summary:
        "The world's largest nominal economy, led by services, technology, finance, advanced manufacturing, energy, and agriculture.",
      bullets: [
        "Global reserve currency role of the US Dollar and deep capital markets",
        "Leading semiconductor design, cloud computing, software, and AI ecosystems",
        "Major aerospace, commercial aviation, biotechnology, and agricultural exports",
        "Significant domestic oil, natural gas, and renewable energy production",
      ],
    },
    {
      title: "Resources and critical infrastructure",
      summary:
        "Abundant energy, agricultural land, and mineral resources integrated with continental rail, highway, port, and digital networks.",
      bullets: [
        "Net energy exporter in natural gas and refined petroleum products (2024 EIA data)",
        "Major maritime port complexes on both Atlantic and Pacific coasts",
        "Extensive submarine cable landings and domestic power-grid interconnections",
      ],
    },
    {
      title: "Military and defence structure",
      summary:
        "The US Armed Forces operate under the Department of Defense (and Department of Homeland Security for the Coast Guard in peacetime) through geographic and functional Unified Combatant Commands.",
      bullets: [
        "~1.30 million active-duty (~450k+ Army, ~340k Navy, ~320k+ Air Force, ~178k USMC, ~15k+ Space Force) plus ~760–790k Reserve/Guard",
        "11 nuclear aircraft carriers (10 Nimitz + 1 Ford), ~65–71 submarines, and 13,000+ total military aircraft across branches",
        "Nuclear triad modernisation: Columbia-class SSBN, B-21 Raider stealth bomber, and LGM-35A Sentinel ICBM",
        "Next-gen programmes: NGAD, F/A-XX, DDG(X), SSN(X), M1E3 Abrams, and Collaborative Combat Aircraft",
      ],
    },
    {
      title: "Defence industry, R&D and procurement",
      summary:
        "A large public-private defence-industrial ecosystem combining prime aerospace/naval contractors with DARPA and emerging commercial-tech firms.",
      bullets: [
        "DARPA and service research laboratories advancing autonomy, materials, and sensing",
        "Major shipbuilding yards, aerospace assembly lines, and munitions supply chains",
        "Foreign Military Sales (FMS) and co-development partnerships with allied nations",
      ],
    },
    {
      title: "Science, space and emerging technologies",
      summary:
        "Global leadership in civil and national-security spaceflight, computing, artificial intelligence, and quantum research.",
      bullets: [
        "NASA civil space exploration and commercial launch ecosystem (Cape Canaveral, Vandenberg)",
        "Global Positioning System (GPS) constellation operated by the US Space Force",
        "National quantum, semiconductor (CHIPS Act), and AI safety/standards initiatives",
      ],
    },
    {
      title: "Foreign policy and international relations",
      summary:
        "Guided by treaty alliances in Europe and the Indo-Pacific, multilateral institutions, trade partnerships, and strategic competition.",
      bullets: [
        "Permanent member of the UN Security Council and founding member of NATO",
        "Bilateral security treaties with Japan, South Korea, Australia, the Philippines, and others",
        "Member of G7, G20, Quad, AUKUS, and APEC frameworks",
      ],
    },
  ],
  sources: [
    { label: "The White House", url: "https://www.whitehouse.gov/" },
    { label: "US Department of Defense", url: "https://www.defense.gov/" },
    { label: "US Census Bureau", url: "https://www.census.gov/" },
    { label: "CIA World Factbook – United States", url: "https://www.cia.gov/the-world-factbook/countries/united-states/" },
  ],
};
