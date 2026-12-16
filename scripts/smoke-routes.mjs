const baseUrl = process.env.SMOKE_BASE_URL || "http://localhost:3000";
const routes = [
  "/",
  "/explore",
  "/countries",
  "/country/india",
  "/country/united-states",
  "/country/china",
  "/country/russia",
  "/equipment/m4-carbine",
  "/geopolitics/maritime-chokepoints-indo-pacific",
  "/history/evolution-of-military-aviation",
  "/future-warfare/ai-autonomy-and-human-oversight",
  "/learning/military-operations",
  "/simulation/border-crisis",
  "/robots.txt",
  "/sitemap.xml",
];

let failures = 0;
for (const route of routes) {
  try {
    const response = await fetch(`${baseUrl}${route}`, { redirect: "manual" });
    if (response.status >= 200 && response.status < 400) {
      console.log(`PASS ${route} ${response.status}`);
    } else {
      console.error(`FAIL ${route} ${response.status}`);
      failures++;
    }
  } catch (error) {
    console.error(`FAIL ${route}: ${error instanceof Error ? error.message : "Request failed"}`);
    failures++;
  }
}

if (failures > 0) process.exit(1);
