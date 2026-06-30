# ToolNexa

A Next.js website combining free utility tools (word counter, QR code
generator, image compressor, password generator, unit converter, age
calculator) with three AI-powered tools (resume builder, cover letter
generator, bio generator) gated behind a free-usage limit + Pro upsell.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## What's already working

- All 6 free utility tools run 100% client-side — no backend needed, no
  data leaves the browser.
- All 9 tool pages have unique SEO titles, meta descriptions, and an
  on-page explainer section for Google to index.
- `sitemap.xml` and `robots.txt` are generated automatically from the tool
  list in `lib/tools.ts` — add a new tool there and it appears everywhere
  (homepage, nav, footer, sitemap) automatically.
- AdSense placeholder slots (`components/AdSlot.tsx`) are dropped in on the
  homepage and every tool page — swap in your real AdSense `<ins>` tags
  when your account is approved.
- The 3 AI tools track free usage (2 free generations each) in
  `localStorage` via `lib/useFreeUsage.ts`, then show a Pro upsell banner.

## What you still need to connect

1. **Real AI generation** — edit `lib/ai.ts`. Replace the demo stub with a
   call to your backend, which calls the Anthropic API
   (`model: "claude-sonnet-4-6"`). Don't call the Anthropic API directly
   from the browser with your API key — proxy it through a server route
   (e.g. `app/api/generate/route.ts`) so the key stays secret.

2. **Payments** — the "Upgrade to Pro" button on `/pricing` is a static
   button. Wire it to Stripe Checkout (or another processor) to actually
   collect the $9/month subscription.

3. **AdSense** — once your AdSense account is approved, replace the
   contents of `components/AdSlot.tsx` with your real ad unit code.

4. **Domain & branding** — the placeholder domain used in metadata is
   `toolnexa.com` (see `app/layout.tsx` and `app/sitemap.ts`). Update once
   you've registered your real domain.

5. **Contact form** — `/contact` is UI-only. Connect it to an email service
   (Resend, Formspree) or your own API route.

6. **Legal pages** — `/privacy` and `/terms` are placeholders. Have them
   reviewed before going live, especially once you're collecting payments.

## Adding a new tool

1. Add an entry to the `tools` array in `lib/tools.ts`.
2. Create `app/tools/<slug>/page.tsx` (metadata + `ToolPageShell`) and a
   client component for the interactive logic, following the pattern of
   any existing tool folder.

That's it — the homepage, nav, footer, and sitemap all read from the same
registry, so a new tool shows up everywhere without extra wiring.
