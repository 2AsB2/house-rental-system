# HANDOFF: 5A Rentals

Last updated: 2026-12-20

## What this is
Public website + owner dashboard for the Bañas family's 6 rental houses (Dasmariñas City, Cavite).
Live: https://5a-rentals.vercel.app (deploys from usad-labs/house-rental-system `main`).
Stack: Next.js 16.4 (cacheComponents), Drizzle + libSQL (local `data/rental.db`, Turso online), Vitest. Setup: README.md.

## Current state
- LIVE on `main` since 2026-12-20 (commit 5111315): home page rebuilt from the approved mockup `docs/design/redesign-v7.html`, then tuned with Bluu (approved 2026-12-20): each section has its own look (photo+card viewing, text+photo mosaic room, lighter houses band, gold numbers band, jeep-route nearby list, paper FAQ, framed closing band with 3 viewing steps, footer with giant wordmark).
- House map: parking between House 3 and 4, with the gate on the walkway in front of the parking (public row and dashboard map both use `siteConfig.row`).
- House pages (`/houses/[slug]`) use the same v7 dark style, shared header/footer in `src/components/site.tsx`.
- Owner dashboard + login restyled to match (2026-12-20): paper, ink and gold tokens + Playfair headings in `src/app/globals.css` (see the "v7 match" block at the end). Big text and tap targets kept for older users. Dashboard house map is the real row drawn top to bottom, walkway beside it, gate at the parking.
- Home page code: `src/app/(site)/page.tsx`, styles `src/app/(site)/site.css` (all scoped under `.v7`), client parts `src/components/home-client.tsx`.
- House order on the row comes from `siteConfig.row` in `src/config/site.ts` (never from the private address field).
- Viewing picker saves to the owner Inbox through `submitInquiry` (tested locally: date + morning/afternoon saved).
- Photos on the home page are Unsplash stand-ins (`siteConfig.photos`), credited in the footer. House tiles use each house's first photo from the dashboard.
- Tests: 48 passing (`npm test`).
- 2026-12-22 (live): dashboard page titles are sticky; Overview (1100px and wider) and Repairs (900px and wider) are exactly one screen and scroll inside; login card is wider with more space.

## Open / next
1. Real photos of the 6 houses and real contact details (phone, Facebook page, Messenger username) from the family. See `docs/real-info-needed.md`. Then swap the Unsplash stand-ins in `siteConfig.photos` and upload house photos in the dashboard.

## Rules
- Never show `fullAddress` on the public site.
- No commit attribution lines. Push only after Bluu verifies.
