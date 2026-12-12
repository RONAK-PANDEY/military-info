import fs from "node:fs";
import path from "node:path";

const manifest = JSON.parse(fs.readFileSync(path.resolve("scripts/image-manifest.json"), "utf8"));
const entries = Object.values(manifest);

const okEntries = entries.filter((e) => e.ok);
const paths = okEntries.map((e) => e.localPath);
const uniquePaths = new Set(paths);

let missingFiles = 0;
for (const p of paths) {
  const full = path.resolve("public", p.slice(1));
  if (!fs.existsSync(full) || fs.statSync(full).size < 1000) {
    console.error("Missing or tiny image:", p);
    missingFiles++;
  }
}

const countryImgs = [
  "/images/countries/usa-hero.jpg",
  "/images/countries/usa-space-maritime.jpg",
  "/images/countries/china-hero.jpg",
  "/images/countries/china-infra-tech.jpg",
  "/images/countries/india-hero.jpg",
  "/images/countries/india-isro-maritime.jpg",
];
for (const p of countryImgs) {
  const full = path.resolve("public", p.slice(1));
  if (!fs.existsSync(full)) {
    console.error("Missing country image:", p);
    missingFiles++;
  }
}

console.log(`Validated ${okEntries.length} equipment images (${uniquePaths.size} unique paths), ${countryImgs.length} country images, missing/invalid: ${missingFiles}`);
if (okEntries.length < 100 || uniquePaths.size !== okEntries.length || missingFiles > 0) {
  process.exit(1);
}
