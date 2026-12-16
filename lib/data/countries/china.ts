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
  updatedAt: "2026-12-16",
  keyMetrics: [
    { label: "Population (est.)", value: "~1.41 billion", year: "2024, National Bureau of Statistics" },
    { label: "Nominal GDP (est.)", value: "~$18.3 trillion", year: "2024, IMF / NBS" },
    { label: "PLAN Battle Force Fleet", value: "~370+ ships & subs", year: "2025–2026, US DoD Report" },
    { label: "Official Defence Budget", value: "~1.67 trillion CNY (~$231B)", year: "2024, NPC Budget Report" },
    { label: "Active Military Personnel", value: "More than 2 million", year: "2025–2026 estimate" },
    { label: "Reserve and Militia", value: "Large; exact totals vary", year: "Public and independent estimates" },
    { label: "Theatre Commands", value: "5", year: "PLA structure, 2016 onward" },
    { label: "Nuclear Warhead Estimate", value: "Approximately 600", year: "January 2025, SIPRI estimate" },
  ],
  inventory: [
    { category: "Main battle tanks", value: "Approximately 5,500", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Public estimates include tanks of several generations and units." },
    { category: "Combat aircraft", value: "Approximately 3,100+", year: "2025 estimate", source: "US DoD / IISS", sourceUrl: "https://media.defense.gov/", note: "Includes fighters, bombers and attack aircraft across PLAAF and PLAN aviation." },
    { category: "Naval vessels", value: "More than 370 battle force", year: "2025 estimate", source: "US Department of Defense", sourceUrl: "https://media.defense.gov/", note: "Hulls can differ from commissioned combatant counts." },
    { category: "Nuclear warheads", value: "Approximately 600", year: "January 2025 estimate", source: "SIPRI Yearbook 2025", sourceUrl: "https://www.sipri.org/yearbook", note: "Rapidly changing public estimate; not an official declared stockpile." },
    { category: "Attack helicopters", value: "Approximately 280+", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Includes attack and armed utility helicopter types." },
    { category: "Fighter aircraft", value: "Approximately 2,000+", year: "2025 estimate", source: "US DoD / IISS", sourceUrl: "https://media.defense.gov/", note: "Includes active fighters and variants under broad public classifications." },
    { category: "Aircraft carriers", value: "3 operating carriers publicly listed", year: "2025–2026", source: "US DoD / PLAN sources", sourceUrl: "https://media.defense.gov/", note: "Includes Liaoning, Shandong and Fujian; exact deployment status changes." },
    { category: "Ballistic-missile submarines", value: "Approximately 6 Type 094-series SSBNs", year: "2025 estimate", source: "US DoD / IISS", sourceUrl: "https://media.defense.gov/", note: "No public real-time operational-load information." },
    { category: "Artillery systems", value: "Thousands across tube and rocket artillery", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Public counts mix active, reserve and support variants." },
    { category: "Unmanned aircraft", value: "Large mixed ISR, strike and experimental fleet", year: "2025–2026", source: "US DoD / IISS", sourceUrl: "https://media.defense.gov/", note: "No authoritative consolidated public count across all research and service systems." },
    { category: "Ballistic missiles", value: "Conventional and nuclear ballistic-missile families across PLARF", year: "2025–2026", source: "US DoD / SIPRI", sourceUrl: "https://media.defense.gov/", note: "Public estimates do not disclose a complete real-time launch-ready inventory." },
    { category: "Cruise missiles", value: "Air, land and naval cruise-missile programmes; stock totals not public", year: "2025–2026", source: "US DoD / IISS", sourceUrl: "https://media.defense.gov/", note: "Only broad programme categories can be reported safely." },
    { category: "Strategic bombers", value: "H-6 family; H-20 programme remains under development", year: "2025–2026", source: "US DoD / IISS", sourceUrl: "https://media.defense.gov/", note: "Operational H-20 status should not be inferred from concept reporting." },
    { category: "Military transport aircraft", value: "Y-20, Y-9 and commercial-derived transport fleets", year: "2025–2026", source: "US DoD / IISS", sourceUrl: "https://media.defense.gov/", note: "Exact airframe totals change and differ by source." },
    { category: "Surface-to-air missile systems", value: "HQ-9, HQ-16, HQ-17 and other layered systems", year: "2025–2026", source: "IISS / US DoD", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Launcher and interceptor totals are not uniformly public." },
    { category: "Logistics and transport", value: "High-speed rail, road, port, airlift and naval sustainment networks", year: "2025–2026", source: "China / independent reporting", sourceUrl: "https://english.www.gov.cn/", note: "The atlas reports capabilities, not real-time mobilisation or cargo status." },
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
      title: "Command structure and theatre commands",
      summary:
        "The Central Military Commission exercises party-state control, while five theatre commands integrate operational responsibilities across regions.",
      bullets: [
        "The CPC Central Military Commission directs the PLA, with the State CMC serving in a parallel constitutional structure",
        "Eastern, Southern, Western, Northern and Central Theatre Commands coordinate joint operations",
        "The PLA Army, Navy, Air Force, Rocket Force and newly structured support services operate as service branches",
        "2024 reforms separated Aerospace, Cyberspace and Information Support from earlier Strategic Support structures",
      ],
    },
    {
      title: "PLA Ground Force",
      summary:
        "The Ground Force combines group armies, mechanised and light brigades, special operations, air-defence and artillery assets.",
      bullets: [
        "Large standing ground-force personnel are assigned to border, garrison and theatre-reserve missions",
        "Western Theatre forces emphasise high-altitude mobility, logistics and integrated air defence",
        "Eastern and Southern formations focus on coastal, amphibious and island-access contingencies",
        "Modernisation priorities include rapid mobility, drone reconnaissance and long-range precision fire",
      ],
    },
    {
      title: "PLAN and maritime security",
      summary:
        "The PLA Navy has the world's largest hull count and an expanding carrier, destroyer, submarine and amphibious fleet.",
      bullets: [
        "Liaoning and Shandong operate conventional carrier aviation; Fujian adds electromagnetic catapult systems",
        "Type 055 destroyers, Type 052D destroyers and Type 054A frigates provide blue-water combatants",
        "Yuan-class, Shang-class and Jin-class submarines cover conventional and nuclear strategic roles",
        "Coast guard, maritime militia and civilian-state fleets also affect the maritime security picture",
      ],
    },
    {
      title: "Air, rocket and space forces",
      summary:
        "PLAAF aviation, Rocket Force missiles and new aerospace support organisations provide air, strategic and orbital capabilities.",
      bullets: [
        "J-20 and J-35 programmes support the drive toward larger stealth-fighter fleets",
        "Strategic bombers, transport aviation, AEW&C aircraft and tanker programmes continue to expand",
        "Rocket Force manages conventional and nuclear missile systems, including ballistic and hypersonic families",
        "Satellite navigation, ISR, communications and anti-satellite capabilities are tied to joint operations",
      ],
    },
    {
      title: "Cyber, intelligence and information support",
      summary:
        "China has combined cyberspace, space, electronic and information functions under specialised military structures.",
      bullets: [
        "The Information Support Force provides communications and network-support functions",
        "Cyberspace Forces manage military cyber defence and network capabilities",
        "Aerospace Forces include space launch, satellite and orbital-system support",
        "Civil-military fusion links universities, commercial technology firms and defence research organisations",
      ],
    },
    {
      title: "Budget, personnel and mobilisation",
      summary:
        "The PLA is a large standing force supported by reserve, militia, conscription and a growing defence-industrial system.",
      bullets: [
        "Official 2024 defence spending was roughly 1.67 trillion yuan, while independent estimates may be larger",
        "Active personnel are commonly assessed at more than 2 million across the PLA and armed police",
        "Militia and reserve institutions provide mobilisation and local support outside active formations",
        "Domestic shipyards and aerospace groups allow sustained platform production and repair",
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
    { label: "Ministry of National Defense, China", url: "http://eng.mod.gov.cn/" },
    { label: "National Bureau of Statistics, China", url: "https://www.stats.gov.cn/english/" },
    { label: "US Department of Defense, China Reports", url: "https://media.defense.gov/" },
    { label: "IISS Military Balance", url: "https://www.iiss.org/publications/the-military-balance/" },
    { label: "SIPRI Yearbook", url: "https://www.sipri.org/yearbook" },
  ],
};
