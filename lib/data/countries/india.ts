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
  updatedAt: "2026-12-16",
  keyMetrics: [
    { label: "Population (est.)", value: "~1.44 billion", year: "2024, UN / MoSPI" },
    { label: "Nominal GDP (est.)", value: "~$3.9–$4.2 trillion", year: "2024–2025, IMF / MoF" },
    { label: "Active Military Personnel", value: "~1.45–1.50 million", year: "2025–2026, MoD / IISS" },
    { label: "Defence Budget (BE)", value: "₹6.22 lakh crore (~$75B)", year: "FY2024–25, Union Budget" },
    { label: "Army Personnel", value: "Approximately 1.2 million", year: "2025–2026 estimate" },
    { label: "Territorial Army", value: "Approximately 50,000 volunteers", year: "2025–2026 public figures" },
    { label: "Paramilitary Personnel", value: "Approximately 1.1–1.3 million", year: "2025 estimate" },
    { label: "Defence Pension Allocation", value: "₹1.41 lakh crore", year: "FY2024–25, Union Budget" },
  ],
  inventory: [
    { category: "Main battle tanks", value: "Approximately 4,700", year: "2025 estimate", source: "IISS Military Balance / public service figures", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Inventory estimates vary by active and reserve status." },
    { category: "Combat aircraft", value: "Approximately 600", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Includes in-service fighter and attack aircraft across services." },
    { category: "Fighter aircraft", value: "Approximately 500+", year: "2025–2026 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Public totals vary with readiness, reserve and variant classification." },
    { category: "Aircraft carriers", value: "2 operating", year: "2025–2026", source: "Indian Navy", sourceUrl: "https://www.indiannavy.nic.in/", note: "INS Vikramaditya and INS Vikrant are publicly identified carriers." },
    { category: "Naval vessels", value: "Roughly 150+", year: "2025–2026", source: "Indian Navy / IISS", sourceUrl: "https://www.indiannavy.nic.in/", note: "Includes ships and submarines; counting categories differ by source." },
    { category: "Nuclear warheads", value: "Approximately 180", year: "January 2025 estimate", source: "SIPRI Yearbook 2025", sourceUrl: "https://www.sipri.org/yearbook", note: "Public estimate, not an operational declaration." },
    { category: "Attack helicopters", value: "Approximately 60+", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Includes attack and armed helicopter variants; exact readiness differs." },
    { category: "Artillery systems", value: "Thousands across towed and self-propelled categories", year: "2025 estimate", source: "IISS Military Balance", sourceUrl: "https://www.iiss.org/publications/the-military-balance/", note: "Estimates differ between in-service, reserve and factory-available systems." },
    { category: "Unmanned aircraft", value: "Growing mixed fleet; no complete authoritative public total", year: "2025–2026", source: "MoD / service disclosures", sourceUrl: "https://www.mod.gov.in/", note: "Public records disclose programmes and systems rather than one universal current count." },
    { category: "Ballistic-missile submarines", value: "3 Arihant-class SSBNs publicly reported", year: "2025–2026", source: "Indian Navy / MoD", sourceUrl: "https://www.indiannavy.nic.in/", note: "This is a public platform count, not an operational deployment or readiness statement." },
    { category: "Paramilitary personnel", value: "Approximately 1.1–1.3 million", year: "2025 estimate", source: "MHA / IISS", sourceUrl: "https://www.mha.gov.in/", note: "Estimate includes central armed-police organisations and varies with reporting definitions." },
    { category: "Ballistic missiles", value: "Multiple Agni and Prithvi families; exact deployed inventory not public", year: "2025–2026", source: "DRDO / SIPRI", sourceUrl: "https://www.drdo.gov.in/", note: "Platform families are public; launch-ready quantities and basing details are excluded." },
    { category: "Cruise missiles", value: "BrahMos and air-, sea- and ground-launched Nirbhay-family programmes", year: "2025–2026", source: "MoD / DRDO", sourceUrl: "https://www.mod.gov.in/", note: "Public sources report programs and platforms, not exact national stock totals." },
    { category: "Strategic bombers", value: "India does not operate a dedicated strategic bomber force", year: "2025–2026", source: "Indian Air Force / IISS", sourceUrl: "https://indianairforce.nic.in/", note: "Fighter-bombers and standoff-missile systems provide much of the conventional strike role." },
    { category: "Military transport aircraft", value: "Mixed C-17, C-130J and IL-76 / An-32 fleets", year: "2025–2026", source: "Indian Air Force", sourceUrl: "https://indianairforce.nic.in/", note: "Counts vary as modernisation and airlifts receive new aircraft." },
    { category: "Surface-to-air missile systems", value: "Layered Akash, Barak, MRSAM and S-400 families", year: "2025–2026", source: "MoD / DRDO", sourceUrl: "https://www.mod.gov.in/", note: "System and launch-unit totals are not all publicly confirmed." },
    { category: "Logistics and transport", value: "Tri-service sealift, airlift and road/rail sustainment networks", year: "2025–2026", source: "MoD / service disclosures", sourceUrl: "https://www.mod.gov.in/", note: "The atlas presents mission categories rather than sensitive deployment or load data." },
  ],
  serviceBranches: [
    { name: "Indian Army", role: "Territorial defence across Himalayan, desert, and plain sectors, plus UN peacekeeping and disaster relief." },
    { name: "Indian Navy", role: "Indian Ocean maritime security, carrier aviation, submarine deterrence, and sea-lane protection." },
    { name: "Indian Air Force", role: "Airspace defence, multirole combat aviation, strategic airlift, and high-altitude logistics." },
    { name: "Indian Coast Guard", role: "Maritime zones protection, search and rescue, anti-smuggling, and marine environmental response." },
    { name: "Assam Rifles", role: "Border management and internal-security support in India's northeast under public command arrangements." },
    { name: "Border Security Force", role: "Peacetime border guarding along India–Pakistan and India–Bangladesh boundaries." },
    { name: "Central Reserve Police Force", role: "Central armed-police support for internal security, public order and high-risk deployments." },
    { name: "Indo-Tibetan Border Police", role: "Border policing and infrastructure security along the India–China frontier." },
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
      title: "Command structure and joint organisation",
      summary:
        "Civilian authority is exercised through elected leadership, while the Chief of Defence Staff and Department of Military Affairs coordinate an expanding tri-service system.",
      bullets: [
        "The Chief of Defence Staff advises the defence minister on joint matters and supports force integration",
        "Integrated Defence Staff coordinates joint doctrine, training, logistics and capability development",
        "Geographic and service commands retain defined peacetime responsibilities and operational control arrangements",
        "The armed forces remain under parliamentary appropriation, annual review and civilian executive authority",
      ],
    },
    {
      title: "Land forces, personnel and mobilisation",
      summary:
        "The Indian Army is organised for Himalayan, desert, plain, northeastern and counter-infiltration responsibilities.",
      bullets: [
        "Approximately 1.2 million active Army personnel and more than 1 million reserve personnel appear in public estimates",
        "The Territorial Army provides trained volunteer augmentation for specified civil-support and rear-area tasks",
        "Northern, Western, Eastern and training organisations support widely separated operational sectors",
        "Modernisation priorities include mountain mobility, artillery, protected mobility, drones and networked communications",
      ],
    },
    {
      title: "Air and space forces",
      summary:
        "The Indian Air Force provides air defence, strike, transport, refuelling and surveillance, supported by national space and communications infrastructure.",
      bullets: [
        "Combat squadrons operate indigenous, Russian-origin and Western aircraft across multiple generations",
        "Major programmes include Tejas, Rafale support, AMCA and TEDBF research, air-to-air refuelling and airborne surveillance",
        "Integrated air-defence networks combine radars, tactical SAM units and strategic surface-to-air systems",
        "NavIC, satellite communications, imagery and national space programmes support military planning and disaster response",
      ],
    },
    {
      title: "Naval and maritime forces",
      summary:
        "The Indian Navy protects sea lanes, littoral approaches and island territories across the Arabian Sea and Bay of Bengal.",
      bullets: [
        "Two publicly identified operating carriers are INS Vikramaditya and INS Vikrant",
        "Western and Eastern Naval Commands provide principal operational naval headquarters",
        "The conventional submarine fleet includes Kalvari-class and Arihant-class nuclear-powered boats",
        "The Andaman & Nicobar Command is India's designated tri-service theatre command",
      ],
    },
    {
      title: "Missile, nuclear and strategic forces",
      summary:
        "India maintains a publicly described credible minimum deterrent under declared political control and a No First Use posture.",
      bullets: [
        "Conventional and strategic families include BrahMos, Prithvi, Agni, Akash, Astra and layered air-defence systems",
        "The Strategic Forces Command coordinates nuclear command and delivery-force arrangements under civilian authority",
        "Arihant-class SSBNs form the sea-based leg of India's publicly described nuclear triad",
        "Public policy emphasises command safeguards, human control and restraint rather than day-to-day operational disclosure",
      ],
    },
    {
      title: "Paramilitary, coast guard and internal security",
      summary:
        "Central armed-police organisations and the Indian Coast Guard support borders, maritime zones, internal security and disaster response.",
      bullets: [
        "Indian Coast Guard conducts maritime law enforcement, search and rescue, and environmental response",
        "Border Security Force guards designated India–Pakistan and India–Bangladesh borders",
        "Indo-Tibetan Border Police handles Himalayan frontier policing and infrastructure security",
        "Assam Rifles and the Central Reserve Police Force support regional security and public-order missions under distinct authorities",
      ],
    },
    {
      title: "Cyber, intelligence and information infrastructure",
      summary:
        "Military, technical and civilian institutions share responsibility for cyber defence, signals collection and national resilience.",
      bullets: [
        "The Defence Cyber Agency coordinates military cyber and information-security responsibilities",
        "National technical and intelligence organisations provide specialised monitoring and analytical functions",
        "CERT-In, NDRF and military disaster organisations support infrastructure response and emergency coordination",
        "Public policy priorities include encrypted communications, incident reporting, secure supply chains and critical-infrastructure protection",
      ],
    },
    {
      title: "Defence budget and procurement",
      summary:
        "The Union Budget separates military revenue spending, capital acquisition, pensions and supporting defence expenditure.",
      bullets: [
        "FY2024–25 defence allocation was approximately ₹6.22 lakh crore, including pension and capital components",
        "The Ministry of Defence administers appropriations through civilian-led executive and parliamentary oversight",
        "Procurement policy prioritises domestic design and manufacturing through iDEX, Make in India and Defence Acquisition Procedure mechanisms",
        "Public investment emphasises air defence, naval ships, submarines, artillery, cyber, space and precision systems",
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
    { label: "Indian Navy", url: "https://www.indiannavy.nic.in/" },
    { label: "Indian Air Force", url: "https://indianairforce.nic.in/" },
    { label: "Indian Army", url: "https://www.indianarmy.nic.in/" },
    { label: "Ministry of Home Affairs", url: "https://www.mha.gov.in/" },
    { label: "Indian Coast Guard", url: "https://indiancoastguard.gov.in/" },
    { label: "Union Budget 2024–25", url: "https://www.indiabudget.gov.in/" },
    { label: "IISS Military Balance", url: "https://www.iiss.org/publications/the-military-balance/" },
    { label: "SIPRI Yearbook", url: "https://www.sipri.org/yearbook" },
  ],
};
