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
const dataRoots = [
  "lib/data/equipment",
  "lib/data/countries",
];
let duplicateSlugErrors = 0;
let brokenReferenceErrors = 0;
let brokenLocalImageErrors = 0;

function readFilesRecursive(directory) {
  const fullDirectory = path.resolve(directory);
  if (!fs.existsSync(fullDirectory)) return [];
  return fs.readdirSync(fullDirectory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(fullDirectory, entry.name);
    return entry.isDirectory() ? readFilesRecursive(fullPath) : fullPath.endsWith(".ts") ? [fullPath] : [];
  });
}

for (const directory of dataRoots) {
  const slugs = new Map();
  for (const file of readFilesRecursive(directory)) {
    const text = fs.readFileSync(file, "utf8");
    for (const match of text.matchAll(/slug:\s*["']([^"']+)["']/g)) {
      const slug = match[1];
      if (slugs.has(slug)) {
        console.error(`Duplicate slug "${slug}" in ${path.relative(process.cwd(), file)} (also in ${path.relative(process.cwd(), slugs.get(slug))})`);
        duplicateSlugErrors++;
      } else {
        slugs.set(slug, file);
      }
    }
  }
}

const countryFiles = readFilesRecursive("lib/data/countries");
const countrySlugs = new Set();
for (const file of countryFiles) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(/slug:\s*["']([^"']+)["']/g)) countrySlugs.add(match[1]);
}

const articleFile = path.resolve("lib/data/articles.ts");
if (fs.existsSync(articleFile)) {
  const text = fs.readFileSync(articleFile, "utf8");
  for (const match of text.matchAll(/relatedCountries:\s*\[([\s\S]*?)\]/g)) {
    for (const countryMatch of match[1].matchAll(/["']([^"']+)["']/g)) {
      if (!countrySlugs.has(countryMatch[1])) {
        console.error(`Unresolved relatedCountries slug: ${countryMatch[1]}`);
        brokenReferenceErrors++;
      }
    }
  }
}

for (const file of [path.resolve("lib/data.ts"), ...readFilesRecursive("app"), ...readFilesRecursive("components"), ...readFilesRecursive("lib")]) {
  if (!fs.existsSync(file)) continue;
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(/(?:src|image):\s*["'](\/images\/[^"']+)["']/g)) {
    const localPath = match[1];
    const full = path.resolve("public", localPath.slice(1));
    if (!fs.existsSync(full)) {
      console.error(`Missing local image reference: ${localPath} (${path.relative(process.cwd(), file)})`);
      brokenLocalImageErrors++;
    }
  }
}

const sourceFiles = [
  "lib/data.ts",
  "lib/data/scenarios.ts",
  "lib/data/articles.ts",
  "lib/data/equipment/aircraft.ts",
  "lib/data/equipment/firearms.ts",
  "lib/data/equipment/land.ts",
  "lib/data/equipment/naval.ts",
  "lib/data/equipment/technology.ts",
  "lib/data/equipment/unmanned.ts",
];
let externalMediaReferences = 0;
for (const file of sourceFiles) {
  const full = path.resolve(file);
  if (!fs.existsSync(full)) continue;
  const text = fs.readFileSync(full, "utf8");
  if (/https:\/\/(?:images\.pexels\.com|images\.unsplash\.com)/i.test(text)) {
    console.error("Unexpected remote stock image reference:", file);
    externalMediaReferences++;
  }
}
for (const p of countryImgs) {
  const full = path.resolve("public", p.slice(1));
  if (!fs.existsSync(full)) {
    console.error("Missing country image:", p);
    missingFiles++;
  }
}

console.log(`Validated ${okEntries.length} equipment images (${uniquePaths.size} unique paths), ${countryImgs.length} country images, missing/invalid: ${missingFiles}, unexpected remote media: ${externalMediaReferences}`);
if (okEntries.length < 100 || uniquePaths.size !== okEntries.length || missingFiles > 0 || externalMediaReferences > 0 || duplicateSlugErrors > 0 || brokenReferenceErrors > 0 || brokenLocalImageErrors > 0) {
  process.exit(1);
}
