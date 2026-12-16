# Global Defence Atlas

A public-source reference for military equipment, four country profiles, geopolitics and history. Dates, estimates and source links appear with the relevant entries.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. No API key, account or public domain is needed for local use.

On Windows, `START-WEBSITE-WINDOWS.bat` can install dependencies and start the site.

## Checks

```bash
npm run typecheck
npm run validate:data
npm run check
```

`npm run check` runs the TypeScript check, content and image validation, then a production build. To check important routes, run `npm run smoke:routes` while the production server is running.

## What's in the atlas

- 177 equipment profiles with local images, public-source references and image credits
- Country profiles for India, the United States, China and the Russian Federation
- Geopolitics, history and future-technology explainers
- Short lessons and fictional decision scenarios
- A “What's New” feed that sorts dated country, article and equipment edits and displays their images

There is no live news feed. The feed changes when an editor adds or materially revises a record and updates its `updatedAt` date.

## Editing content and images

Use [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) when adding or revising records. Keep estimates dated, link claims to sources, and describe each image accurately. The update feed uses the record's local image and alt text; equipment pages also show available image credits.

The site is an educational reference, not a live operational picture. Do not add real-time deployment or readiness information, or instructions for weapon construction or use. Scenario outcomes are fictional, not forecasts.

## Contact

For a correction, include the page and a source: [mastertechnical722@gmail.com](mailto:mastertechnical722@gmail.com).
