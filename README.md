# Fuel Nutrición

Static Next.js App Router storefront for a single weekly lunch menu and manual WhatsApp inquiries. No checkout, storage or remote tracking.

## Local setup

Use Node 24 and npm 11. Run `npm ci`, `npx playwright install chromium`, copy `.env.example` to `.env.local`, then run `npm run dev`. Visit http://localhost:3000. Configuration is optional for preview. The public preview displays five illustrative dishes dated December 14–18, 2026. Their photos, prices, availability and macros are examples. Update the dates together to exercise a different week. Past days close automatically. Demo order buttons explain why sending is blocked.

## Publishing data

- In `src/data/menu.ts`, replace the empty fallback array in `live` with approved DailyMenu records. Keep the development-only test override. Each entry requires a local YYYY-MM-DD date and a meal matching `src/lib/domain.ts`. Use one Monday–Friday week, no duplicates. Missing days display an empty state. Use null for unverified nutrition fields, price, weight and allergens. Set isDemo to false only for verified meals. The public demo preview is controlled by `showDemoMenuPublicly` in `src/data/business.ts`. Turn it off after adding verified meals.
- Put approved photos in `public/images` and reference them with an absolute site path. Replace the generated chicken hero and sharing placeholder with an approved product shot. Confirm copy and claims before launch.
- Only available and limited accept order inquiries. Set sold, closed or soon manually. No automatic stock changes. Rebuild after every change. Keep WhatsApp confirmation mandatory because customers can have stale pages open.
- Edit FAQ, legal information, Instagram and showPlans in `src/data/business.ts`. Confirm delivery area and fees, cutoff, payment, vegetarian availability, allergens and nutrition methodology. Delivery and final total remain pending in chat.
- The verified WhatsApp contact is configured as the source default. NEXT_PUBLIC_WHATSAPP_NUMBER can override it per environment. Invalid values open a local notice. Set SITE_URL to the approved HTTPS origin. Keep ALLOW_INDEXING false until launch. Development and Vercel previews always block indexing.
- NEXT_PUBLIC_ANALYTICS defaults off. When true, listen for the browser event `fuel` and read detail.event and detail.properties. No provider, cookies or message text. Review consent before attaching any exporter. Reconcile inquiries against manually confirmed sales.

## Checks

Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run e2e`, then `npm run build`. Use `npm start` to check production on a free port. Playwright starts an isolated development server on 3210, injects test fixtures, inspects links without clicking and blocks wa.me. Never set TEST_MENU manually. Use `npm run format` before review. For optional local screenshots run `node tests/preview.mjs` with port 3000 active. Run `npx lighthouse http://localhost:3000 --chrome-flags="--headless"` against production. Expect the crawlability check to fail while indexing is disabled.

## Vercel release

After explicit approval, import the repository as a Next.js project, use Node 24, npm ci, npm run build and default output. Configure environment variables per environment. First check a protected preview with indexing off, including the encoded message, keyboard navigation, mobile layout and unavailable states. Verify real data, domain and phone with the business. Only then enable ALLOW_INDEXING in Production and promote a fresh production build. Inspect robots.txt, sitemap.xml and canonical metadata. Roll back to the prior verified deployment if necessary.

See docs/product for requirements, docs/architecture for UI and implementation decisions, src/features for the interactive menu, contact controls and FAQ, and src/app for page composition and metadata.
