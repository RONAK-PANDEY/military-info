# Global Defence & Geopolitics Knowledge Atlas

A visual-first educational encyclopedia for military technology, country profiles, geopolitics, military history, future security and fictional crisis simulations.

## Requirements

- Node.js 22 or newer (required by the current Google Gen AI JavaScript SDK major version)
- npm
- A Gemini API key only if you want to use Atlas AI

## Run locally

1. Extract the project ZIP.
2. Open a terminal in the `global-defence-atlas` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Open `.env.local` and add your Gemini key:

   ```env
   GEMINI_API_KEY=your_key_here
   GEMINI_MODEL=gemini-3.8-flash
   ```

   Get a key from https://aistudio.google.com/apikey. The chatbot returns a setup message until a key is supplied. The key is read only by the server and is never sent to the browser. Gemini free-tier quotas and model availability can change. Google states that free-tier content may be used to improve its products, so do not send private, sensitive or confidential information through the chatbot; review Google's current terms and privacy settings.

5. Start the website:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000.

On Windows, you can also double-click `START-WEBSITE-WINDOWS.bat`; it checks for Node/npm, installs packages if needed and starts the development server.

For deployment, set `NEXT_PUBLIC_SITE_URL=https://your-domain` in the hosting environment so the generated sitemap and robots file use your real domain.

## Production build

```bash
npm run build
npm run start
```

## What is included

- Responsive homepage and global search
- Explore library with equipment and technology cards
- Individual object profiles with a primary photograph, quick facts, specifications, concise history and sources
- Know Your Country country dashboard and country comparison
- Geopolitics, history, future warfare and learning sections
- Four interactive educational crisis simulations
- Atlas AI chat route using the official `@google/genai` SDK
- Last site build date and individual content update dates
- Local starter content in `lib/data.ts`

## Content and update dates

The application includes working pages and interactive features across all major modules, with a starter dataset (currently a small set of country and equipment profiles). It is not a fully populated inventory of every item or every country. Expand and verify records in `lib/data.ts` using `CONTENT_GUIDE.md`. For each record, update its `updatedAt` date. The footer shows the current site build date, while profile pages show their own content update date. Do not present estimates as confirmed figures: include a source and reporting date.

## Images and licensing

The starter UI uses a small set of externally hosted illustrative photographs from Pexels. Check each photographer's page and the Pexels licence before production reuse. Each image credit/source is recorded alongside the sample content where available. Replace or extend these with verified public-domain or properly licensed photographs. Never assume an image found through a search engine is free to reuse.

## Gemini privacy and free-tier notes

Atlas AI sends the visitor question and limited recent chat history to Google Gemini through the server-side API route. Google's free-tier terms currently state that submitted content may be used to improve its products. Do not enter personal, sensitive, confidential or private information. Check Google's current terms, model availability and free-tier quota before public deployment.

## Safety and accuracy

This is an educational reference site. Keep equipment entries focused on identification, history, broad roles and publicly documented specifications. Keep simulations fictional and focused on uncertainty, diplomacy, humanitarian impact, critical infrastructure and preventing escalation. Do not add construction instructions, targeting support, sensitive operational details or real-time deployment data.

## Important production note

This starter uses local TypeScript data and does not require PostgreSQL or a CMS account. It is immediately runnable and can be expanded later with a database and content-management system. Protect the Gemini endpoint with authentication, rate limits and monitoring before making the site public.
