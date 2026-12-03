# Stayloops

Website for **Stayloops House**, a direct home rental in Lofoten, Norway.
Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Framer Motion and lucide-react.

Live site: https://villas-six.vercel.app

## Structure

- `src/app/page.tsx`: the home page (the whole site is this one page).
- `src/components/FeaturedLanding.tsx`: navbar, hero, photo galleries, FAQ and guest-book pieces used by the page.
- `src/components/Forms.tsx`: the enquiry form, which posts to `POST /api/enquiry` (`src/app/api/enquiry/route.ts`).
- `src/components/Footer.tsx`: site footer.
- `src/data/`: house details, guest reviews, FAQs and nearby experiences.
- `src/lib/site.ts`: the public site URL used for SEO tags and the sitemap. Change it if the domain changes.
- `public/skandic/`: photos and hero video (from the free Skandic template by Pixco; see `skandic-assets-inventory.md`).

The old address `/villas/coral-island-house` permanently redirects to `/` (see `next.config.ts`).

## Commands

```bash
npm run dev        # Local dev server at http://localhost:3000
npm run typecheck  # TypeScript check
npm run lint       # ESLint
npm run build      # Production build
```
