import type { Country } from "@/lib/types";

export const india: Country = {
  slug: "india",
  name: "India",
  region: "South Asia",
  capital: "New Delhi",
  government: "Federal parliamentary republic",
  currency: "Indian Rupee (INR)",
  languages: "Hindi and English for Union official purposes; 22 Eighth Schedule languages",
  flag: "🇮🇳",
  image: "/images/countries/india-hero.jpg",
  neighbours: ["Pakistan", "China", "Nepal", "Bhutan", "Bangladesh", "Myanmar"],
  overview:
    "India is the world's most populous nation and largest parliamentary democracy, located at the heart of the Indian Ocean region. It combines a fast-growing services, digital, and manufacturing economy with an indigenous space programme, modernising armed forces, and multi-aligned global diplomacy.",
  updatedAt: "2026-12-12",
  keyMetrics: [
    { label: "Population (est.)", value: "~1.44 billion", year: "2024, UN / MoSPI" },
    { label: "Nominal GDP (est.)", value: "~$3.9–$4.2 trillion", year: "2024–2025, IMF / MoF" },
    { label: "Active Military Personnel", value: "~1.45–1.50 million", year: "2025–2026, MoD / IISS" },
    { label: "Defence Budget (BE)", value: "₹6.22 lakh crore (~$75B)", year: "FY2024–25, Union Budget" },
  ],
  inventory: [
    { category: "Main battle tanks", value: "Approximately 4,700", year: "2025 estimate", source: "IISS Military Balance / public service figures", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Inventory estimates vary by active and reserve status." },
    { category: "Combat aircraft", value: "Approximately 600", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Includes in-service fighter and attack aircraft across services." },
    { category: "Naval vessels", value: "Roughly 150+", year: "2025–2026", source: "Indian Navy / IISS", sourceUrl: "https://www.indiannavy.nic.in/", note: "Includes ships and submarines; counting categories differ by source." },
    { category: "Nuclear warheads", value: "Approximately 180", year: "January 2025 estimate", source: "SIPRI Yearbook 2025", sourceUrl: "https://www.sipri.org/yearbook", note: "Public estimate, not an operational declaration." },
    { category: "Attack helicopters", value: "Approximately 60+", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Includes attack and armed helicopter variants; exact readiness differs." },
  ],
  serviceBranches: [
    { name: "Indian Army", role: "Territorial defence across Himalayan, desert, and plain sectors, plus UN peacekeeping and disaster relief." },
    { name: "Indian Navy", role: "Indian Ocean maritime security, carrier aviation, submarine deterrence, and sea-lane protection." },
    { name: "Indian Air Force", role: "Airspace defence, multirole combat aviation, strategic airlift, and high-altitude logistics." },
    { name: "Indian Coast Guard", role: "Maritime zones protection, search and rescue, anti-smuggling, and marine environmental response." },
  ],
  gallery: [
    {
      src: "/images/countries/india-hero.jpg",
      alt: "New Delhi Kartavya Path and India Gate at sunrise",
      caption: "Kartavya Path, North and South Block, and India Gate in New Delhi at sunrise.",
    },
    {
      src: "/images/countries/india-isro-maritime.jpg",
      alt: "Indian coastal spaceport and Indian Ocean maritime vessels",
      caption: "Coastal heavy-lift launchpad and Indian Ocean maritime patrol vessels.",
    },
  ],
  sections: [
    {
      title: "Geography, borders and Indian Ocean frontage",
      summary:
        "India spans the northern Himalayan mountain arc, the fertile Indo-Gangetic plains, the Deccan Plateau, western deserts, and a 7,516 km coastline projecting into the Indian Ocean.",
      bullets: [
        "Northern Himalayan frontiers and Line of Actual Control / Line of Control sectors",
        "Major river systems including the Ganga, Brahmaputra, Indus tributaries, Godavari, and Krishna",
        "Strategic peninsular position overlooking Arabian Sea and Bay of Bengal shipping lanes",
        "Island territories: Andaman & Nicobar Islands (near Malacca Strait) and Lakshadweep",
      ],
    },
    {
      title: "History and constitutional heritage",
      summary:
        "Home to ancient urban civilisations and diverse empires, India gained independence in 1947 and adopted a sovereign democratic constitution in 1950.",
      bullets: [
        "Indus Valley civilisation and classical Maurya, Gupta, Chola, and regional kingdoms",
        "Mughal era, European trading presence, and British colonial rule",
        "Independence on 15 August 1947 and Constitution effective 26 January 1950",
        "Sustained democratic elections and federal linguistic reorganisation since 1950",
      ],
    },
    {
      title: "Government and democratic institutions",
      summary:
        "A federal parliamentary republic with powers divided between the Union and 28 states plus 8 Union Territories.",
      bullets: [
        "President as constitutional head of state; Prime Minister and Council of Ministers lead the executive",
        "Bicameral Parliament: Lok Sabha (House of the People) and Rajya Sabha (Council of States)",
        "Independent Supreme Court, High Courts, and Election Commission of India",
        "Chief of Defence Staff (CDS) and Department of Military Affairs supporting jointness",
      ],
    },
    {
      title: "Society and demographic profile",
      summary:
        "With over 1.44 billion people and a median age under 30 (2024 UN estimates), India has the world's largest youth workforce and immense linguistic and cultural diversity.",
      bullets: [
        "Over 22 constitutionally recognised languages and hundreds of regional dialects",
        "Large engineering, IT, medical, and scientific talent pool",
        "Rapid expansion of digital literacy and mobile connectivity",
      ],
    },
    {
      title: "Economy, digital public infrastructure and industry",
      summary:
        "One of the fastest-growing major economies, combining global IT services and pharmaceuticals with growing electronics, automotive, and infrastructure investment.",
      bullets: [
        "Digital Public Infrastructure (Aadhaar, UPI) transforming financial inclusion and payments",
        "Global hub for software engineering, R&D centres, and generic/vaccine pharmaceuticals",
        "Production-Linked Incentive (PLI) schemes boosting electronics, solar, and semiconductor assembly",
      ],
    },
    {
      title: "Resources, energy and connectivity",
      summary:
        "Growing renewable energy capacity alongside significant coal reserves and imported crude oil/LNG requirements.",
      bullets: [
        "Major expansion in solar and wind power toward 2030 non-fossil capacity targets",
        "Dependence on maritime oil and LNG imports from West Asia and global suppliers",
        "Dedicated freight corridors, expressways, and port modernisation (Sagarmala)",
      ],
    },
    {
      title: "Military and defence posture",
      summary:
        "India maintains one of the world's largest volunteer armed forces, structured for continental border readiness, maritime security, and disaster relief.",
      bullets: [
        "Approx. 1.45–1.5M active personnel (~1.2M Army, ~140k Air Force, ~70–75k Navy) plus 1.1M+ reserves",
        "Indian Navy operates 2 carriers (INS Vikramaditya, INS Vikrant), 13 destroyers, ~20 frigates, and ~19–20 submarines",
        "Credible minimum nuclear deterrence with a declared No First Use policy and 3 Arihant-class SSBNs",
        "Major future programmes: AMCA 5th-gen fighter, TEDBF naval fighter, Project 75I AIP submarines",
      ],
    },
    {
      title: "Defence industry, DRDO and indigenisation",
      summary:
        "Active push toward self-reliance ('Atmanirbhar Bharat' in defence) through DRDO, Defence PSUs, and private-sector participation.",
      bullets: [
        "Indigenous platforms including INS Vikrant aircraft carrier, LCA Tejas, and Arjun MBT",
        "Shipbuilding at Mazagon Dock, Cochin Shipyard, and Garden Reach Shipbuilders",
        "Growing defence exports in naval systems, artillery, and aerospace components",
      ],
    },
    {
      title: "Science, space (ISRO) and emerging tech",
      summary:
        "India's space programme (ISRO) is globally recognised for cost-effective orbital launches, lunar exploration, and regional navigation.",
      bullets: [
        "Chandrayaan-3 lunar south-pole landing (2023) and Aditya-L1 solar mission",
        "NavIC regional satellite navigation system and PSLV/LVM3 launch vehicles",
        "National Quantum Mission, IndiaAI initiatives, and expanding semiconductor fabrication plans",
      ],
    },
    {
      title: "Foreign policy and strategic autonomy",
      summary:
        "India pursues multi-aligned diplomacy ('strategic autonomy'), engaging simultaneously with Western, Eurasian, and Global South partners.",
      bullets: [
        "Active member of the UN, G20 (2023 Presidency), Quad, BRICS, and SCO",
        "Neighbourhood First and Act East policies shaping South Asian and ASEAN ties",
        "Net security and HADR (Humanitarian Assistance & Disaster Relief) responder in the Indian Ocean",
      ],
    },
  ],
  sources: [
    { label: "Government of India – National Portal", url: "https://www.india.gov.in/" },
    { label: "Ministry of Defence, India", url: "https://www.mod.gov.in/" },
    { label: "Ministry of External Affairs, India", url: "https://www.mea.gov.in/" },
    { label: "Indian Space Research Organisation (ISRO)", url: "https://www.isro.gov.in/" },
  ],
};
