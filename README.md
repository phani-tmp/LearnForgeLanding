# LearnForge — Marketing Site (Next.js)

Turn any document into training that proves people learned it. This is the
LearnForge homepage, built on **Next.js (App Router)** for server-rendered,
SEO-friendly pages — converted from the original single-file HTML into a
component architecture.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Other commands:

```bash
npm run build    # production build (.next/) — homepage is statically pre-rendered
npm run start    # serve the production build
```

## Why Next.js (SEO)

- The homepage is **statically generated** — the full marketing copy ships in the
  initial HTML, so crawlers index real content (not an empty JS shell).
- SEO handled in `app/layout.jsx` via the Metadata API: title/description,
  OpenGraph + Twitter cards, canonical URL, robots, and **JSON-LD** structured
  data for `SoftwareApplication`.
- Update the production domain in `app/layout.jsx` (`SITE_URL`) before launch and
  add an OG image (e.g. `/public/og.png`, then set `openGraph.images`).

## Project structure

```
app/
  layout.jsx           <html>, fonts, all SEO metadata + JSON-LD
  page.jsx             Server component -> renders <Home/>
src/
  components/
    Home.jsx           'use client' shell: modal state + global UX, composes sections
    Nav, Hero, TrustMarquee, Stats, Features, HowItWorks, UseCases, Demos,
    Compare, Testimonials, Integrations, Personas, FAQ, FinalCTA, Footer,
    WaitlistModal
    Pricing.jsx        Built but NOT mounted (deferred pending team discussion)
  data.js              ALL editable copy: stats, features, use cases, demos, FAQ…
  icons.jsx            Shared SVG icons
  hooks/useScrollReveal.js
  styles.css           Full design system (imported in layout)
public/
  demos/               Drop your demo .mp4 files here (see demos/README.txt)
.legacy-vite/          Old Vite scaffold, superseded — safe to delete
```

## Editing content

Most copy lives in `src/data.js` — change features, FAQs, use cases,
testimonials, integrations, and the comparison table there without touching
markup.

## Demo videos

Drop MP4s into `public/demos/` using the filenames in
`public/demos/README.txt`. Tiles play inline; a missing file shows a styled
placeholder telling you exactly where to drop the video.

## What changed vs. the original HTML

- Rebuilt as a Next.js App Router app (SSR/SSG for SEO).
- Replaced the browser `window.storage` waitlist with React state — wire it to
  your backend in `WaitlistModal.jsx` (`handleSubmit`).
- Added a premium **Features** grid and hero social-proof rating.
- Researched the competitor (x-pilot.ai) and folded in the angles they lead with
  — animated explanations, 50+ languages, source-accuracy — while keeping
  LearnForge’s real edge they lack: **audit trail, native SCORM, participation
  proof, role personalization**.
- **Pricing is intentionally not shown** (deferred for team discussion). The
  component exists in `src/components/Pricing.jsx` for when you’re ready.

## Connecting the waitlist form

`src/components/WaitlistModal.jsx` → `handleSubmit` currently simulates a submit.
Replace the `await new Promise(...)` line with a `fetch` POST to your waitlist
endpoint (serverless function, Airtable, HubSpot form API, etc.).

---

## What LearnForge is

LearnForge converts the documents regulated teams already live in — SOPs,
regulations, policies, FDA Warning Letters, course material — into interactive
training **video** with in-video quizzes and an **audit trail**. The point isn’t
prettier videos; it’s **defensible** training: every line is cited to its source
paragraph, every learner’s participation and comprehension is recorded, and the
whole package exports natively to your LMS as SCORM/xAPI. When an auditor or
accreditor asks “who was trained, on what, and how do you know they understood
it?”, LearnForge is the answer — in minutes, not a six-week scramble.
