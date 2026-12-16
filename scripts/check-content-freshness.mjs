import fs from "node:fs";
import path from "node:path";

const directory = path.resolve("lib/data/countries");
const now = new Date();
const staleAfterDays = 365;
let staleProfiles = 0;

for (const entry of fs.readdirSync(directory)) {
  if (!entry.endsWith(".ts") || entry === "index.ts") continue;
  const file = path.join(directory, entry);
  const text = fs.readFileSync(file, "utf8");
  const updatedMatch = text.match(/updatedAt:\s*["'](\d{4}-\d{2}-\d{2})["']/);
  if (!updatedMatch) {
    console.error(`Missing profile review date: ${entry}`);
    staleProfiles++;
    continue;
  }

  const updatedAt = new Date(`${updatedMatch[1]}T00:00:00Z`);
  const ageDays = Math.floor((now.getTime() - updatedAt.getTime()) / 86_400_000);
  if (ageDays > staleAfterDays) {
    console.log(`STALE ${entry}: last reviewed ${updatedMatch[1]} (${ageDays} days ago)`);
    staleProfiles++;
  } else {
    console.log(`CURRENT ${entry}: reviewed ${updatedMatch[1]} (${ageDays} days ago)`);
  }

  const inventoryBlock = text.match(/inventory:\s*\[([\s\S]*?)\],\s*(?:serviceBranches|gallery|sections)/);
  if (!inventoryBlock) continue;
  if (!/year:\s*["'][^"']+(?:2025|2026)[^"']*["']/.test(inventoryBlock[1])) {
    console.log(`REVIEW ${entry}: inventory entries need a clear reporting year`);
  }
}

console.log(`Content freshness review complete: ${staleProfiles} stale/missing profiles`);
