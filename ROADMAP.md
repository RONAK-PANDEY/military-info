# Global Defence Atlas — V2 Growth Roadmap

## 1. Automated Testing & Data Integrity Checks
- Add **Vitest** (or Node's built-in `node:test`) to validate that every `slug` in `lib/data/equipment/*.ts`, `lib/data/articles.ts`, and `lib/data/countries/*.ts` is unique and that all `related` / `relatedCountries` references resolve.
- Add **Playwright** smoke tests for `/`, `/explore`, `/countries`, `/country/russia`, and `/equipment/[slug]` navigation.

## 2. Dedicated Visuals & Media Pipeline
- Generate and wire the remaining flagship visuals (`b-21-raider.jpg`, `operation-sindoor.jpg`) into `public/images/` once image-generation quota resets.
- Migrate `<img>` tags on high-traffic cards to `next/image` with explicit `sizes` for automatic WebP/AVIF optimization.

## 3. Interactive Comparison & Live Search
- Expand the country comparison panel on `/countries` to support side-by-side defence & unmanned-systems metrics across India, USA, China, and Russia.
- Add instant keyboard-accessible search (`/` shortcut) in the header that surfaces matching operations, geopolitics briefs, and equipment.
