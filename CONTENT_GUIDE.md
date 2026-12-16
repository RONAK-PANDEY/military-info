# Content and media guide

## Add an equipment profile

Add an object to the `equipment` array in `lib/data.ts`. Use a unique URL-safe `slug`. Keep the short description concise. Put the most useful facts in `quickFacts`, category-specific values in `specifications`, and a short historical explanation in `history`.

Every entry should include:

- Name, category, type, origin and manufacturer.
- Introduction or discovery/development date where known.
- Weight or another category-relevant headline measurement, with the configuration or variant stated.
- A properly identified image, or an explicit note that the image is illustrative.
- Image credit, source links and last-reviewed date.
- Relevant variants and connected subjects.

Do not invent missing values. Use `Not publicly confirmed`, `Varies by variant`, or omit a value when appropriate. Distinguish manufacturer claims, official figures, independent estimates and disputed information.

## Add a country profile

Add a record to the `countries` array in `lib/data.ts`. Include a concise overview and short sections for geography, government, society, economy, resources, infrastructure, military and defence, science/technology, foreign policy and international relations. Link to official government or statistical sources. Add a reporting year to numerical data in the text.

## Add a simulation

Add a `Scenario` record to the `scenarios` array. Keep it fictional. Use decision choices that teach verification, communication, restraint, human oversight, civilian protection, resilience and de-escalation. Do not create real-world targeting, attack planning, weapons employment or operational deployment exercises. Include a debrief explaining why outcomes are educational illustrations rather than predictions.

## Images and licensing

Use images that are public domain, licensed for the intended use, or directly authorised by the rights holder. Record the photographer/creator, source page and licence/attribution details. A search-engine result is not a licence. Clearly label illustrative images when the exact equipment or subject is not confirmed.

## Updates and sourcing

Update each profile's `updatedAt` value whenever its content is materially revised. Keep primary sources close to the claims they support. Record the year for budgets, inventories, personnel and other time-sensitive statistics. The footer date reflects the newest country, article or equipment record review date; it is not a build or deployment date.

The homepage **What's New** feed is generated from country, article and equipment records. A new or materially revised record appears automatically when its `updatedAt` date is current. Keep its local image, descriptive `imageAlt`, summary/overview and image credit or caption accurate; do not edit a separate feed list or hard-code a “last updated” timestamp. Learning lessons and simulations are not included because they do not currently track review dates.
