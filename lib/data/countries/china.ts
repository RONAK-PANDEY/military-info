import type { Country } from "@/lib/types";

export const china: Country = {
  slug: "china",
  name: "China",
  region: "East Asia",
  capital: "Beijing",
  government: "One-party socialist republic",
  currency: "Renminbi / Yuan (CNY)",
  languages: "Standard Chinese (Mandarin); recognised regional and minority languages",
  flag: "🇨🇳",
  image: "/images/countries/china-hero.jpg",
  neighbours: [
    "India",
    "Pakistan",
    "Afghanistan",
    "Tajikistan",
    "Kyrgyzstan",
    "Kazakhstan",
    "Russia",
    "Mongolia",
    "North Korea",
    "Vietnam",
    "Laos",
    "Myanmar",
    "Nepal",
    "Bhutan",
  ],
  overview:
    "The People's Republic of China is an East Asian state with a population exceeding 1.4 billion, the world's largest manufacturing base, extensive domestic infrastructure, a rapidly modernising military establishment, and a central role in global trade and Indo-Pacific geopolitics.",
  updatedAt: "2026-12-12",
  keyMetrics: [
    { label: "Population (est.)", value: "~1.41 billion", year: "2024, National Bureau of Statistics" },
    { label: "Nominal GDP (est.)", value: "~$18.3 trillion", year: "2024, IMF / NBS" },
    { label: "PLAN Battle Force Fleet", value: "~370+ ships & subs", year: "2025–2026, US DoD Report" },
    { label: "Official Defence Budget", value: "~1.67 trillion CNY (~$231B)", year: "2024, NPC Budget Report" },
  ],
  inventory: [
    { category: "Main battle tanks", value: "Approximately 5,500", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Public estimates include tanks of several generations and units." },
    { category: "Combat aircraft", value: "Approximately 3,100+", year: "2025 estimate", source: "US DoD / IISS", sourceUrl: "https://media.defense.gov/", note: "Includes fighters, bombers and attack aircraft across PLAAF and PLAN aviation." },
    { category: "Naval vessels", value: "More than 370 battle force", year: "2025 estimate", source: "US Department of Defense", sourceUrl: "https://media.defense.gov/", note: "Hulls can differ from commissioned combatant counts." },
    { category: "Nuclear warheads", value: "Approximately 600", year: "January 2025 estimate", source: "SIPRI Yearbook 2025", sourceUrl: "https://www.sipri.org/yearbook", note: "Rapidly changing public estimate; not an official declared stockpile." },
    { category: "Attack helicopters", value: "Approximately 280+", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Includes attack and armed utility helicopter types." },
  ],
  serviceBranches: [
    { name: "PLA Ground Force (PLAGF)", role: "Land defence, combined-arms brigades, border security, and territorial operations." },
    { name: "PLA Navy (PLAN)", role: "Coastal defence, far-seas naval presence, aircraft carrier operations, and submarine forces." },
    { name: "PLA Air Force (PLAAF)", role: "Airspace defence, stealth fighter operations, strategic airlift, and airborne early warning." },
    { name: "PLA Rocket Force (PLARF)", role: "Conventional and nuclear ballistic, cruise, and hypersonic missile deterrence." },
    { name: "PLA Aerospace, Cyberspace & Information Support Forces", role: "Restructured 2024 branches handling space systems, cyber defence, and networked information support." },
  ],
  gallery: [
    {
      src: "/images/countries/china-hero.jpg",
      alt: "Beijing skyline and historic imperial architecture at golden hour",
      caption: "Beijing skyline and historic imperial rooflines at dusk.",
    },
    {
      src: "/images/countries/china-infra-tech.jpg",
      alt: "Modern Chinese deep-water port, high-speed rail, and aerospace observatory",
      caption: "Deep-water port cranes, high-speed rail bridge, and aerospace tracking dome.",
    },
  ],
  sections: [
    {
      title: "Geography, borders and maritime seas",
      summary:
        "China spans diverse terrain from the Tibetan Plateau and western deserts to fertile eastern plains and a long Pacific coastline.",
      bullets: [
        "Shares land borders with 14 sovereign states across East, South, Central, and North Asia",
        "Major river systems including the Yangtze (Chang Jiang) and Yellow River (Huang He)",
        "Maritime frontage along the Bohai, Yellow, East China, and South China Seas",
        "High-altitude Himalayan and Karakoram borders in the west and southwest",
      ],
    },
    {
      title: "History and state formation",
      summary:
        "One of the world's oldest continuous civilisations, shaped by imperial dynasties, twentieth-century upheaval, and the founding of the People's Republic in 1949.",
      bullets: [
        "Imperial eras from Qin and Han through Tang, Song, Ming, and Qing dynasties",
        "Founding of the People's Republic of China in October 1949",
        "Economic opening and industrial reform beginning in 1978",
        "Rapid urbanisation, industrial scaling, and global trade integration since 2001 WTO entry",
      ],
    },
    {
      title: "Government and party-state structure",
      summary:
        "Governed as a unitary socialist state under the leadership of the Communist Party of China (CPC), with parallel party, state, and military organs.",
      bullets: [
        "National People's Congress (NPC) serves as the highest legislative body",
        "State Council functions as the central administrative government",
        "Central Military Commission (CMC) exercises unified command over the armed forces",
        "Provincial, autonomous region, municipal, and Special Administrative Region (Hong Kong, Macau) levels",
      ],
    },
    {
      title: "Society and demographics",
      summary:
        "A population of roughly 1.41 billion (2024) undergoing rapid demographic ageing alongside major investments in STEM education and urban infrastructure.",
      bullets: [
        "Over 66% urbanisation rate (2024 NBS figures)",
        "Large annual output of engineering, computer science, and physical-science graduates",
        "Demographic transition with declining birth rates and an ageing workforce",
      ],
    },
    {
      title: "Economy, manufacturing and trade",
      summary:
        "The world's second-largest nominal economy and largest goods exporter, central to global electronics, clean energy, and industrial supply chains.",
      bullets: [
        "Leading global producer of electric vehicles, solar panels, batteries, and consumer electronics",
        "State-owned enterprises (SOEs) alongside large private technology and manufacturing firms",
        "Extensive high-speed rail (>45,000 km) and automated container-port networks",
      ],
    },
    {
      title: "Resources, energy and infrastructure",
      summary:
        "Rich in coal and rare-earth processing capacity while heavily reliant on imported crude oil, natural gas, and iron ore via maritime routes.",
      bullets: [
        "Dominant global share in rare-earth element refining and battery mineral processing",
        "Heavy reliance on maritime energy imports transiting the Strait of Malacca",
        "Rapid expansion of domestic solar, wind, hydro, and nuclear power generation",
      ],
    },
    {
      title: "Military and defence modernisation",
      summary:
        "The People's Liberation Army (PLA) has undergone sweeping structural reforms since 2015, including theatre commands and 2024 force-structure updates.",
      bullets: [
        "Five Theatre Commands (Eastern, Southern, Western, Northern, Central) for joint operations",
        "World's largest navy by hull count (~370+ battle-force ships/subs, 3 carriers incl. Fujian, ~6 SSBNs, ~40+ SSKs)",
        "Expanding 5th-gen fighter fleet (J-20, J-35/J-35A), Type 076 EMALS assault carrier (Sichuan), and H-20 stealth bomber programme",
        "Official defence budget (~1.67 trillion CNY in 2024); independent estimates note additional off-budget R&D",
      ],
    },
    {
      title: "Defence industry and civil-military fusion",
      summary:
        "Large state-owned defence conglomerates integrate aerospace, shipbuilding, electronics, and dual-use commercial technologies.",
      bullets: [
        "Major shipbuilding capacity producing naval combatants and commercial vessels",
        "Aviation Industry Corporation of China (AVIC) and aerospace groups developing domestic platforms",
        "Policy emphasis on dual-use AI, semiconductors, maritime autonomy, and space systems",
      ],
    },
    {
      title: "Science, space and emerging technologies",
      summary:
        "Major national investments in space exploration, satellite navigation, quantum communications, and artificial intelligence.",
      bullets: [
        "Tiangong modular space station and Chang'e lunar exploration programme (CNSA)",
        "BeiDou-3 global satellite navigation constellation providing independent PNT",
        "Leading research output in AI, telecommunications, and quantum information science",
      ],
    },
    {
      title: "Foreign policy and international relations",
      summary:
        "Active across multilateral institutions, regional connectivity initiatives, and strategic competition with the United States and regional neighbours.",
      bullets: [
        "Permanent member of the UN Security Council",
        "Central role in BRICS, Shanghai Cooperation Organisation (SCO), and Belt and Road Initiative (BRI)",
        "Complex regional security dynamics in the South China Sea, East China Sea, and Himalayan frontier",
      ],
    },
  ],
  sources: [
    { label: "State Council of the People's Republic of China", url: "https://english.www.gov.cn/" },
    { label: "Ministry of Foreign Affairs of China", url: "https://www.mfa.gov.cn/eng/" },
    { label: "National Bureau of Statistics of China", url: "https://www.stats.gov.cn/english/" },
    { label: "CIA World Factbook – China", url: "https://www.cia.gov/the-world-factbook/countries/china/" },
  ],
};
