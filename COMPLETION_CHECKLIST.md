# Atlas Completion Checklist

## Completed

- [x] Core Next.js App Router architecture and strict TypeScript
- [x] Responsive shared header, navigation, mobile menu and footer
- [x] Editorial home, Reference, Countries, Geopolitics, History and Future Warfare pages
- [x] 177 equipment profiles with local media validation
- [x] Four deep country profiles: India, United States, China and Russian Federation
- [x] Country inventory, reporting dates, uncertainty notes and source links
- [x] Three-country and extended inventory comparison
- [x] Search, filters, saved searches and load-more behavior
- [x] Dark mode with system preference and persisted choice
- [x] Article bookmarks and reading progress
- [x] Lesson track progress and knowledge checks
- [x] Fictional crisis simulations with scores and debriefs
- [x] Direct email contact for questions and corrections
- [x] Dynamic metadata, canonical URLs, robots and sitemap
- [x] What's New feed auto-sorted from country, article and equipment updates with local images and review dates
- [x] Organization, Website and Article structured data
- [x] Security headers; unused chat endpoint and dependency removed
- [x] Production build and static route generation

## Remaining repository work

- [x] Run a final browser QA pass at 360 px, 768 px, 1024 px and 1440 px, including What's New images and filters
- [x] Add duplicate-slug and reference-resolution checks to `validate-data.mjs`
- [x] Replace remaining raw `<img>` tags with `next/image` on high-traffic pages
- [x] Review and normalize all article/equipment image captions and exact-attribution metadata
- [x] Add source-update reminders for time-sensitive country inventory figures
- [x] Add a lightweight automated smoke-test script for key routes
- [ ] Recheck source URLs and image licences during each data-review cycle
- [ ] With every material content revision, verify its `updatedAt`, local image, alt text and attribution so it appears accurately in What's New
