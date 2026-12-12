import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("public/images/equipment");
const MANIFEST_PATH = path.resolve("scripts/image-manifest.json");
fs.mkdirSync(OUT_DIR, { recursive: true });

// Curated exact Wikipedia article titles (or fallback search queries) for all 103 equipment slugs
const WIKI_TITLES = {
  // Firearms (16)
  "colt-m1911": "M1911_pistol",
  "m16-service-rifle": "M16_rifle",
  "m4-carbine": "M4_carbine",
  "m7-ngsw-rifle": "XM7_rifle",
  "m17-m18-pistol": "SIG_Sauer_M17",
  "m240-machine-gun": "M240_machine_gun",
  "m249-saw": "M249_light_machine_gun",
  "m2-browning": "M2_Browning",
  "qbz-95-rifle": "QBZ-95",
  "qbz-191-rifle": "QBZ-191",
  "insas-rifle": "INSAS_rifle",
  "ak-203-rifle": "AK-203",
  "sig-716-india": "SIG_SG_516",
  "ak-47-kalashnikov": "AK-47",
  "fn-fal": "FN_FAL",
  "glock-17": "Glock",

  // Land Systems (18)
  "main-battle-tank": "Main_battle_tank",
  "m1-abrams": "M1_Abrams",
  "type-99a-mbt": "Type_99_tank",
  "type-96-mbt": "Type_96_tank",
  "type-15-light-tank": "Type_15_tank",
  "arjun-mbt": "Arjun_(tank)",
  "t-90-bhishma": "T-90",
  "t-72-ajeya": "T-72",
  "zorawar-light-tank": "Zorawar_LT",
  "m2-bradley": "M2_Bradley",
  "stryker-icv": "Stryker",
  "zbd-04a-ifv": "ZBD-04",
  "whap-tata-drdo": "Tata_Kestrel",
  "bmp-2-sarath": "BMP-2",
  "m142-himars": "M142_HIMARS",
  "pinaka-mbrl": "Pinaka_multi-barrel_rocket_launcher",
  "k9-vajra": "K9_Thunder",
  "m777-howitzer": "M777_howitzer",

  // Aircraft (23)
  "f-16-fighting-falcon": "General_Dynamics_F-16_Fighting_Falcon",
  "f-35-lightning-ii": "Lockheed_Martin_F-35_Lightning_II",
  "f-22-raptor": "Lockheed_Martin_F-22_Raptor",
  "f-15ex-eagle-ii": "Boeing_F-15EX_Eagle_II",
  "fa-18ef-super-hornet": "Boeing_F/A-18E/F_Super_Hornet",
  "b-2-spirit": "Northrop_B-2_Spirit",
  "b-21-raider": "Northrop_Grumman_B-21_Raider",
  "b-52-stratofortress": "Boeing_B-52_Stratofortress",
  "c-17-globemaster-iii": "Boeing_C-17_Globemaster_III",
  "c-130j-super-hercules": "Lockheed_Martin_C-130J_Super_Hercules",
  "p-8-poseidon": "Boeing_P-8_Poseidon",
  "j-20-mighty-dragon": "Chengdu_J-20",
  "j-16-fighter": "Shenyang_J-16",
  "j-10c-vigorous-dragon": "Chengdu_J-10",
  "j-15-flying-shark": "Shenyang_J-15",
  "y-20-kunpeng": "Xi%27an_Y-20",
  "h-6k-bomber": "Xi%27an_H-6",
  "hal-tejas": "HAL_Tejas",
  "su-30mki": "Sukhoi_Su-30MKI",
  "rafale-fighter": "Dassault_Rafale",
  "hal-prachand-lch": "HAL_Prachand",
  "ah-64-apache": "Boeing_AH-64_Apache",
  "ch-47-chinook": "Boeing_CH-47_Chinook",

  // Naval (18)
  "aircraft-carrier": "Aircraft_carrier",
  "submarine": "Submarine",
  "gerald-r-ford-carrier": "Gerald_R._Ford-class_aircraft_carrier",
  "nimitz-class-carrier": "Nimitz-class_aircraft_carrier",
  "type-003-fujian": "Chinese_aircraft_carrier_Fujian",
  "shandong-carrier": "Chinese_aircraft_carrier_Shandong",
  "ins-vikrant": "INS_Vikrant_(2013)",
  "ins-vikramaditya": "INS_Vikramaditya",
  "arleigh-burke-destroyer": "Arleigh_Burke-class_destroyer",
  "type-055-destroyer": "Type_055_destroyer",
  "type-052d-destroyer": "Type_052D_destroyer",
  "kolkata-visakhapatnam-destroyer": "Kolkata-class_destroyer",
  "nilgiri-frigate": "Nilgiri-class_frigate_(2019)",
  "constellation-frigate": "Constellation-class_frigate",
  "virginia-class-ssn": "Virginia-class_submarine",
  "columbia-class-ssbn": "Columbia-class_submarine",
  "type-094-ssbn": "Type_094_submarine",
  "ins-arihant": "INS_Arihant",

  // Unmanned (14)
  "unmanned-aerial-vehicle": "Unmanned_aerial_vehicle",
  "military-ground-robot": "Unmanned_ground_vehicle",
  "mq-9-reaper": "General_Atomics_MQ-9_Reaper",
  "rq-4-global-hawk": "Northrop_Grumman_RQ-4_Global_Hawk",
  "mq-25-stingray": "Boeing_MQ-25_Stingray",
  "wing-loong-ii": "CAIG_Wing_Loong_II",
  "wz-7-soaring-dragon": "Guizhou_WZ-7_Soaring_Dragon",
  "wz-8-recon-uav": "AVIC_WZ-8",
  "ch-5-rainbow": "CASC_Rainbow",
  "tapas-bh-201": "DRDO_Rustom",
  "drishti-10-starliner": "Elbit_Hermes_900",
  "daksh-rov": "DRDO_Daksh",
  "quadruped-ugv": "Boston_Dynamics_Spot",
  "uncrewed-surface-vessel": "Unmanned_surface_vehicle",

  // Defence Technology (14)
  "radar-system": "Radar",
  "aesa-phased-array-radar": "AN/SPY-6",
  "patriot-air-defence": "Patriot_missile",
  "thaad-missile-defence": "Terminal_High_Altitude_Area_Defense",
  "s-400-triumf": "S-400_missile_system",
  "hq-9-air-defence": "HQ-9",
  "akash-air-defence": "Akash_(missile)",
  "gps-navigation-constellation": "Global_Positioning_System",
  "beidou-navigation-system": "BeiDou",
  "navic-irnss": "Indian_Regional_Navigation_Satellite_System",
  "electronic-warfare-suite": "Electronic_warfare",
  "sonar-undersea-sensing": "Sonar",
  "cyber-defence-operations": "Computer_security",
  "ai-decision-support": "Artificial_intelligence",

  // === INDIA NEW CURRENT + FUTURE (25) ===
  "asmi-smg": "ASMI_submachine_gun",
  "vidhwansak-amr": "Vidhwansak",
  "trichy-assault-rifle": "Trichy_assault_rifle",
  "iwi-tavor-india": "IWI_Tavor",
  "atags-howitzer": "ATAGS",
  "dhanush-howitzer": "Dhanush_(howitzer)",
  "nag-namica-atgm": "Nag_(missile)",
  "hal-dhruv-alh": "HAL_Dhruv",
  "drdo-netra-aewc": "DRDO_AEW%26CS",
  "mirage-2000-iaf": "Dassault_Mirage_2000",
  "sepecat-jaguar-iaf": "SEPECAT_Jaguar",
  "hal-amca": "HAL_AMCA",
  "hal-tejas-mk2": "HAL_Tejas_Mk2",
  "hal-tedbf": "HAL_TEDBF",
  "kalvari-class-submarine": "Kalvari-class_submarine_(2015)",
  "shivalik-class-frigate": "Shivalik-class_frigate",
  "kamorta-class-corvette": "Kamorta-class_corvette",
  "ins-jalashwa-lpd": "INS_Jalashwa",
  "project-75i-submarine": "Project_75I-class_submarine",
  "ghatak-ucav": "DRDO_Ghatak",
  "brahmos-cruise-missile": "BrahMos",
  "barak-8-mrsam": "Barak_8",
  "astra-bvr-missile": "Astra_(missile)",
  "project-kusha-bmd": "Indian_Ballistic_Missile_Defence_Programme",
  "gaganyaan-space": "Gaganyaan",

  // === CHINA NEW CURRENT + FUTURE (28) ===
  "qsz-92-pistol": "QSZ-92",
  "qbu-88-rifle": "QBU-88",
  "qjy-88-lmg": "QJY-88",
  "qlu-11-grenade-launcher": "QLU-11",
  "zbl-08-ifv": "Type_08",
  "plz-05-howitzer": "PLZ-05",
  "pcl-181-howitzer": "PCL-181",
  "phl-16-mlrs": "PHL-16",
  "shenyang-j-35": "Shenyang_FC-31",
  "kj-500-aewc": "KJ-500",
  "kj-600-aewc": "Grumman_E-2_Hawkeye",
  "harbin-z-20": "Harbin_Z-20",
  "changhe-z-10": "CAIC_Z-10",
  "xian-h-20": "Northrop_Grumman_B-21_Raider",
  "harbin-z-21": "Attack_helicopter",
  "type-075-lhd": "Type_075_landing_helicopter_dock",
  "type-054a-frigate": "Type_054A_frigate",
  "type-039a-yuan-ssk": "Type_039A_submarine",
  "type-093-shang-ssn": "Type_093_submarine",
  "type-076-sichuan": "Type_076_landing_helicopter_dock",
  "type-004-carrier": "Chinese_aircraft_carrier_programme",
  "type-095-096-submarines": "Type_095_submarine",
  "gj-11-sharp-sword": "Hongdu_GJ-11",
  "bzk-005-uav": "BZK-005",
  "hq-16-17-sam": "HQ-16",
  "df-17-df-26-missiles": "DF-17",
  "yaogan-isr-satellites": "Yaogan",
  "qianfan-megaconstellation": "Qianfan",

  // === UNITED STATES NEW CURRENT + FUTURE (21) ===
  "xm250-lmg": "XM250",
  "barrett-m82-m107": "Barrett_M82",
  "m109a7-paladin": "M109_howitzer",
  "oshkosh-jltv": "Joint_Light_Tactical_Vehicle",
  "m10-booker": "M10_Booker",
  "m1e3-abrams-future": "M1_Abrams",
  "xm30-omfv": "Optionally_Manned_Fighting_Vehicle",
  "e-2d-hawkeye": "Northrop_Grumman_E-2_Hawkeye",
  "kc-46a-pegasus": "Boeing_KC-46_Pegasus",
  "uh-60m-black-hawk": "Sikorsky_UH-60_Black_Hawk",
  "v-22-osprey": "Bell_Boeing_V-22_Osprey",
  "ngad-fighter": "Next_Generation_Air_Dominance",
  "fa-xx-fighter": "Boeing_F/A-18E/F_Super_Hornet",
  "america-class-lha": "America-class_amphibious_assault_ship",
  "ticonderoga-cruiser": "Ticonderoga-class_cruiser",
  "ohio-class-ssbn": "Ohio-class_submarine",
  "ddgx-destroyer": "DDG(X)",
  "ssnx-submarine": "SSN(X)",
  "xq-58a-valkyrie": "Kratos_XQ-58_Valkyrie",
  "aegis-bmd-sm3": "Aegis_Ballistic_Missile_Defense_System",
  "lgm-35a-sentinel": "LGM-35_Sentinel",
};

const HEADERS = {
  "User-Agent": "GlobalDefenceAtlas/1.0 (educational-encyclopedia; contact@example.org)",
};

function stripHtml(str = "") {
  return str.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

async function fetchJson(url, retries = 2) {
  const res = await fetch(url, { headers: HEADERS });
  if (res.status === 429 && retries > 0) {
    await new Promise((r) => setTimeout(r, 2000));
    return fetchJson(url, retries - 1);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function getCommonsMeta(imageUrl) {
  try {
    const filename = decodeURIComponent(imageUrl.split("/").pop().split("?")[0]);
    const cleanName = filename.replace(/^\d+px-/, "");
    const api = `https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(cleanName)}&prop=imageinfo&iiprop=extmetadata|url&format=json`;
    const data = await fetchJson(api);
    const pages = data?.query?.pages || {};
    const page = Object.values(pages)[0];
    const info = page?.imageinfo?.[0];
    const meta = info?.extmetadata || {};
    const artist = stripHtml(meta.Artist?.value || meta.Credit?.value || "Wikimedia Commons contributor");
    const license = stripHtml(meta.LicenseShortName?.value || "Wikimedia Commons");
    const sourceUrl = info?.descriptionurl || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(cleanName)}`;
    return { artist: artist.slice(0, 90), license: license.slice(0, 60), sourceUrl };
  } catch {
    return { artist: "Wikimedia Commons", license: "Public / CC License", sourceUrl: "" };
  }
}

async function searchCommonsFallback(query) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=800&format=json`;
  const data = await fetchJson(api);
  const pages = Object.values(data?.query?.pages || {});
  for (const p of pages) {
    const info = p?.imageinfo?.[0];
    if (!info) continue;
    if (!/image\/(jpeg|png|webp)/i.test(info.mime || "")) continue;
    const meta = info.extmetadata || {};
    return {
      imgUrl: info.thumburl || info.url,
      artist: stripHtml(meta.Artist?.value || meta.Credit?.value || "Wikimedia Commons").slice(0, 90),
      license: stripHtml(meta.LicenseShortName?.value || "Wikimedia Commons").slice(0, 60),
      sourceUrl: info.descriptionurl || "",
    };
  }
  return null;
}

async function processItem(slug, wikiTitle) {
  // Check if already downloaded in manifest
  let imgUrl = null;
  let meta = { artist: "Wikimedia Commons", license: "Public / CC License", sourceUrl: "" };

  try {
    const summary = await fetchJson(`https://en.wikipedia.org/api/rest_v1/page/summary/${wikiTitle}`);
    imgUrl = summary?.thumbnail?.source || summary?.originalimage?.source || null;
    if (imgUrl) {
      meta = await getCommonsMeta(summary?.originalimage?.source || imgUrl);
      if (!meta.sourceUrl && summary?.content_urls?.desktop?.page) {
        meta.sourceUrl = summary.content_urls.desktop.page;
      }
    }
  } catch {
    // fallback below
  }

  if (!imgUrl || /\.svg(\?|$)/i.test(imgUrl)) {
    try {
      const fallback = await searchCommonsFallback(wikiTitle.replace(/_/g, " "));
      if (fallback) {
        imgUrl = fallback.imgUrl;
        meta = { artist: fallback.artist, license: fallback.license, sourceUrl: fallback.sourceUrl };
      }
    } catch {
      // keep null
    }
  }

  if (!imgUrl) {
    return { slug, ok: false, reason: "No image found" };
  }

  // Determine extension
  const rawExt = path.extname(imgUrl.split("?")[0]).toLowerCase();
  const ext = [".jpg", ".jpeg", ".png", ".webp"].includes(rawExt) ? (rawExt === ".jpeg" ? ".jpg" : rawExt) : ".jpg";
  const filename = `${slug}${ext}`;
  const outPath = path.join(OUT_DIR, filename);

  const imgRes = await fetch(imgUrl, { headers: HEADERS });
  if (!imgRes.ok) {
    return { slug, ok: false, reason: `Download HTTP ${imgRes.status}` };
  }
  const buf = Buffer.from(await imgRes.arrayBuffer());
  fs.writeFileSync(outPath, buf);

  return {
    slug,
    ok: true,
    localPath: `/images/equipment/${filename}`,
    imageCredit: `${meta.artist} (${meta.license})`,
    imageLicense: meta.license,
    imageSourceUrl: meta.sourceUrl,
  };
}

async function main() {
  const existing = fs.existsSync(MANIFEST_PATH) ? JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8")) : {};
  const entries = Object.entries(WIKI_TITLES);
  const results = { ...existing };

  // Process in small batches of 3 with a short pause to avoid 429
  for (let i = 0; i < entries.length; i += 3) {
    const batch = entries.slice(i, i + 3);
    const settled = await Promise.all(
      batch.map(async ([slug, title]) => {
        if (results[slug]?.ok && fs.existsSync(path.resolve("public", results[slug].localPath.slice(1)))) {
          return results[slug];
        }
        return processItem(slug, title);
      })
    );
    for (const r of settled) {
      results[r.slug] = r;
    }
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(results, null, 2));
    const okCount = Object.values(results).filter((x) => x.ok).length;
    console.log(`Processed ${Math.min(i + 3, entries.length)}/${entries.length} (OK: ${okCount})`);
    await new Promise((r) => setTimeout(r, 350));
  }

  const failed = Object.values(results).filter((x) => !x.ok);
  console.log("DONE. Failed count:", failed.length);
  if (failed.length) console.log("Failed:", failed);
}

main();
