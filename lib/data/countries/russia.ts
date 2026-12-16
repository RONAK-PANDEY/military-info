import type { Country } from "@/lib/types";

export const russia: Country = {
  slug: "russia",
  name: "Russian Federation",
  region: "Eastern Europe & Northern Asia",
  capital: "Moscow",
  government: "Federal semi-presidential republic",
  currency: "Russian ruble (RUB)",
  languages: "Russian (official)",
  overview:
    "Spanning eleven time zones across Eurasia, Russia maintains a large nuclear triad, extensive Arctic and Northern Sea Route infrastructure, major conventional forces and a globally significant defence-industrial base.",
  image: "/images/equipment/t-90-bhishma.jpg",
  flag: "🇷🇺",
  neighbours: ["China", "Kazakhstan", "Mongolia", "Belarus", "Finland", "Norway", "Georgia", "Azerbaijan", "Ukraine"],
  keyMetrics: [
    { label: "Population", value: "Approximately 146 million", year: "2024 estimate" },
    { label: "Land area", value: "17.1 million km²", year: "2024" },
    { label: "Active military", value: "Approximately 1.32 million", year: "2024–2025 public estimates" },
    { label: "Official Defence Budget", value: "Publicly planned category varies annually", year: "2025 Federal Budget" },
    { label: "Nuclear Inventory Estimate", value: "Approximately 5,459 warheads", year: "January 2025, SIPRI estimate" },
  ],
  inventory: [
    { category: "Main battle tanks", value: "Several thousand held; readiness varies", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Published totals mix active formations, stored equipment and losses." },
    { category: "Combat aircraft", value: "Approximately 1,500+", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Across VKS and naval aviation; availability and losses vary." },
    { category: "Naval vessels", value: "Over 280 in Russian fleet", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Includes auxiliary and coastal vessels depending on classification." },
    { category: "Nuclear warheads", value: "Approximately 5,459 total inventory", year: "January 2025 estimate", source: "SIPRI Yearbook 2025", sourceUrl: "https://www.sipri.org/yearbook", note: "Includes deployed and reserve categories; not a real-time operational count." },
    { category: "Fighter aircraft", value: "Approximately 1,200+", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Availability and combat losses change continuously." },
    { category: "Ballistic-missile submarines", value: "Approximately 10–12 SSBNs in the public fleet", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Includes Borey, Delta and older classes; readiness differs by platform." },
    { category: "Artillery systems", value: "Thousands across tube, rocket and towed categories", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Public totals mix active, stored and losses-affected categories." },
    { category: "Unmanned aircraft", value: "Large mixed and expanding fleet", year: "2025–2026", source: "IISS / open service reporting", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "A consolidated authoritative public inventory is not available." },
    { category: "Ballistic missiles", value: "Silo, road-mobile and submarine ballistic-missile families", year: "2025–2026", source: "SIPRI / IISS", sourceUrl: "https://www.sipri.org/yearbook", note: "Arms-control reporting and public estimates should not be treated as live readiness." },
    { category: "Cruise missiles", value: "Air, land and sea-launched cruise-missile programmes", year: "2025–2026", source: "IISS / open service reporting", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Exact current stock totals are not public." },
    { category: "Strategic bombers", value: "Tu-95, Tu-160 and Tu-22M fleets", year: "2025–2026", source: "IISS / Russian MoD", sourceUrl: "https://eng.mil.ru/", note: "Availability and assigned conventional/nuclear roles vary." },
    { category: "Military transport aircraft", value: "Il-76, An-124 and An-22 aviation capacity", year: "2025–2026", source: "IISS / Russian MoD", sourceUrl: "https://eng.mil.ru/", note: "Specific aircraft availability changes with maintenance and operations." },
    { category: "Surface-to-air missile systems", value: "S-300, S-400 and emerging S-500 families", year: "2025–2026", source: "IISS / SIPRI", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Launcher and missile totals are not a fully public real-time count." },
    { category: "Logistics and transport", value: "Rail, road, airlift, sea and Arctic sustainment capacity", year: "2025–2026", source: "IISS / Russian government", sourceUrl: "https://eng.mil.ru/", note: "The atlas does not report current mobilisation or supply movements." },
  ],
  serviceBranches: [
    { name: "Russian Ground Forces", role: "Mechanised, armoured, artillery, and air-defence formations." },
    { name: "Russian Aerospace Forces (VKS)", role: "Tactical aviation, long-range strategic bombers, space, and air/missile defence." },
    { name: "Russian Navy (VMF)", role: "Northern, Pacific, Baltic, and Black Sea Fleets, including SSBN nuclear deterrence." },
    { name: "Strategic Missile Forces (RVSN)", role: "Land-based intercontinental ballistic missile (ICBM) triad leg." },
    { name: "Special Operations Forces", role: "Special reconnaissance, direct action and partner-force support under Russia's General Staff." },
    { name: "National Guard (Rosgvardia)", role: "Internal security, critical-site protection, public order and mobilisation support." },
    { name: "Border Service", role: "Federal border protection across land, maritime and Arctic sectors." },
  ],
  gallery: [
    {
      src: "/images/equipment/t-90-bhishma.jpg",
      alt: "Russian-design T-90 main battle tank",
      caption: "T-90-family armoured vehicle example; not a substitute for current force-location or readiness data.",
    },
    {
      src: "/images/equipment/submarine.jpg",
      alt: "Submarine representing Russia's undersea deterrent and conventional fleet",
      caption: "Illustrative undersea-platform image for the Russian naval and strategic context.",
    },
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
      title: "Government, military authority and mobilisation",
      summary:
        "Russia combines presidential executive authority, a federal administration and General Staff-led military institutions.",
      bullets: [
        "The President serves as Supreme Commander-in-Chief under the constitution",
        "The Ministry of Defence and General Staff manage budgetary, administrative and operational military functions",
        "The National Defence Management Centre supports national-level situational coordination",
        "Reserve, conscription and mobilisation structures provide personnel for wartime expansion",
      ],
    },
    {
      title: "Geography, borders and strategic depth",
      summary:
        "Russia's Eurasian geography creates long borders, severe terrain, remote basing needs and major internal-transport dependencies.",
      bullets: [
        "Eleven time zones require distributed command and strategic transport capacity",
        "The Kola Peninsula hosts major Northern Fleet and SSBN infrastructure",
        "The Northern Sea Route is central to Arctic shipping and military-search operations",
        "The Baltic, Black Sea and Pacific fleets operate in distinct strategic and logistical environments",
      ],
    },
    {
      title: "Russian Ground Forces",
      summary:
        "Ground forces combine mechanised, armoured, artillery, air-assault, engineering and air-defence formations.",
      bullets: [
        "Western, Southern, Central and Eastern military districts coordinate land forces and rear support",
        "Mobilised formations, regular units and stored equipment all appear in public force estimates",
        "Modernisation emphasis has included drones, electronic warfare, protected mobility and long-range fires",
        "Training, logistics and replacement capacity vary across brigades and wartime mobilisation categories",
      ],
    },
    {
      title: "Russian Aerospace Forces",
      summary:
        "VKS combines combat aviation, strategic bombers, air defence and military space responsibilities.",
      bullets: [
        "Su-27, Su-30, Su-35 and Su-57 fighters support air-defence and strike missions",
        "Tu-95, Tu-160 and Tu-22M aircraft provide long-range aviation and deterrence",
        "S-300, S-400 and mobile air-defence systems support layered ground-based protection",
        "Military space units operate launch, navigation, communications and reconnaissance support",
      ],
    },
    {
      title: "Russian Navy",
      summary:
        "The Navy is organised around Northern, Pacific, Baltic and Black Sea fleets, with Caspian and Arctic support responsibilities.",
      bullets: [
        "Northern Fleet bastions support strategic submarines and the Kola Peninsula",
        "Borey and Delta-class ballistic-missile submarines support Russia's sea-based deterrent",
        "Surface fleets include frigates, corvettes, cruisers and nuclear attack submarines",
        "Icebreaking and port infrastructure support Arctic sovereignty, sea-lane and rescue operations",
      ],
    },
    {
      title: "Strategic missile and nuclear forces",
      summary:
        "Russia maintains a nuclear triad and a large land-, sea- and air-based strategic deterrent.",
      bullets: [
        "Strategic Missile Forces operate silo-based and road-mobile ICBM capabilities",
        "Nuclear ballistic-missile submarines provide a survivable sea-based leg",
        "Long-range bombers carry standoff and conventional or nuclear roles within declared national doctrine",
        "Public stockpile estimates are not a real-time or operational launch-state measure",
      ],
    },
    {
      title: "Cyber, intelligence and electronic warfare",
      summary:
        "Russian military planning includes signals, cyber, electronic-warfare and information operations across state institutions.",
      bullets: [
        "The Main Intelligence Directorate and other services conduct strategic and military intelligence",
        "Electronic-warfare formations support jamming, deception and spectrum-denial activities",
        "Military cyber units operate under national command and specialised defence structures",
        "Public reporting distinguishes between information operations, cyber espionage and armed conflict",
      ],
    },
    {
      title: "Industry, budget and modernisation",
      summary:
        "Russia has a large state-linked defence-industrial system spanning aerospace, shipbuilding, missiles and armoured vehicles.",
      bullets: [
        "Rostec, United Aircraft Corporation, United Shipbuilding Corporation and major missile groups control many prime contractors",
        "Priority programmes include hypersonic delivery systems, S-500 research, Su-57, Poseidon and long-range drones",
        "Sanctions, wartime demand and parts availability affect production quality, schedules and maintenance",
        "Public defence budgets mix official ruble categories with difficult-to-estimate supplementary and secret expenditure",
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
    { label: "Russian Ministry of Defence", url: "https://eng.mil.ru/" },
    { label: "Russian Ministry of Foreign Affairs", url: "https://mid.ru/en/" },
    { label: "Russian Federal Statistics Service", url: "https://eng.rosstat.gov.ru/" },
    { label: "NATO Russia-NATO Council archive", url: "https://www.nato.int/cps/en/natohq/topics_50633.htm" },
  ],
};
