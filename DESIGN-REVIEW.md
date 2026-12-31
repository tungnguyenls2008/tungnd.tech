# Design review — tungnd.tech

## Implemented — 2026-12-31 (deployed live)

All high-impact fixes plus the bigger visual enhancements below were implemented and deployed to
https://tungnd.tech (S3 sync + CloudFront invalidation `E1GCBRGE88KNVB`):

- Replaced every emoji icon with Font Awesome icons across hero buttons/stats, About, Experience,
  Certifications, mobile menu and contact language badges (flag SVGs).
- Hero: added a readable dark scrim, pill pre-title, fixed title line-height/margins so the
  script title no longer covers the subtitle, and counters now render the final value on
  reduced motion / if the observer never fires (with decimal formatting `99.9%`).
- Section headings: reduced subtitle overlap and offset anchor scrolling so sticky header no
  longer hides the section title.
- Added a profile photo (`public/images/profile.png`) in About and a "Core strengths at a
  glance" proficiency bar chart in Skills (with EN/VI i18n labels and reduced-motion support).
- Contact: consistent gradient styling, full-width email card (no truncation), themed badges,
  proper primary CV button.
- SEO/meta: canonical, Open Graph, Twitter card, JSON-LD Person, theme-color; removed duplicate
  Google Fonts `@import` from `handwritten-hero.scss`.
- Verified live at 1440×900 and 390×844: no horizontal overflow, no console errors, all
  images/assets load, counters reach `7+ / 20+ / 99.9%`.

Dimensions to implement earlier notes were removed; the original review notes remain below for context.

Reviewed live at https://tungnd.tech on 2026-12-31 (desktop 1440×900, mobile 390×844) against the
`ui-design` doctrine. Verdict: distinctive handwritten identity and a solid content structure,
but there are several concrete issues worth fixing — and the page is missing imagery/charts that
the design doctrine expects.

## High-impact fixes

1. **Emoji icons render as tofu boxes (`□`) on systems without an emoji font.** Observed in
   headless Chromium for the hero buttons (📄 / 📧), the hero stat cards (💼 / 🚀), About
   value cards, Experience company icons, and two Certified cards. Font Awesome is already
   bundled — replace emoji with inline SVG or Font Awesome icons for consistent rendering.
2. **Hero subtitle is covered by the script title.** "Senior Web Developer & Solution Architect
   · AI-Augmented" collides with the descender of the script "Nguyen". Increase spacing or
   reduce heading overlap (and re-check at 1440 and 390 widths).
3. **Low contrast in the hero.** White pre-title/subtitle text over the pastel gradient is hard
   to read. Add a darker translucent scrim behind the hero copy or darken the copy colour.
4. **Section headings clip under the sticky header and collide with subtitles.** "Skills" is
   cut off at the top and "Experience"/"Certified" descenders overlap the subtitle. Add
   `scroll-margin-top` to anchor sections and adjust heading margins/line-height so script
   descenders clear the subtitle.
5. **Hero stats show `0+ / 0+ / 0%` before the count-up triggers** (and with reduced motion).
   Ensure the final values are rendered statically as a fallback and animate from there.
6. **Mobile:** verified separately; header/menu works, but the same emoji/contrast/spacing
   issues apply. Re-test after fixes.

## Design enhancements (bigger wins)

- **Add real imagery:** no profile photo is used on the page even though `cv-src/profile.png`
  exists; use a photo in the hero/About and add real project thumbnails/screenshots for a
  selected-projects showcase (downloaded locally, never hotlinked).
- **Add a data graphic:** the skills/domains content is all pill lists; a compact skill chart or
  experience timeline would satisfy the "images + graphics + a chart" checklist and add visual
  interest.
- **Unify the icon system:** some sections use Font Awesome, some use emoji, some cards have
  none. Pick one family (inline SVG / FA) and apply it consistently.
- **Contact section feels disconnected:** it drops the handwritten/vibrant style for a plain
  grey/blue panel; email and GitHub entries truncate with `...`. Give it the same visual
  language and show full labels (or intentional short labels).
- **Typography & performance:** body font is Quicksand (overused-generic tendency); consider a
  more distinctive pairing while keeping Storytella. `handwritten-hero.scss` imports several
  Google font families (Noto Sans CJK/Arabic, Dancing Script, Permanent Marker) on top of
  `index.html` and unused `.eot`/`.svg` font files are shipped — trim to the fonts actually
  used and self-host/limit weights (CSS bundle is ~344 KB).
- **SEO/social:** `index.html` has title + description but no canonical, Open Graph/Twitter
  card, `og:image`, or JSON-LD Person schema. Add them (the profile photo can be the social
  image).
- **Accessibility/motion polish:** add `aria-hidden` to decorative icons, visible focus
  styles, and confirm `prefers-reduced-motion` disables the particle/counter/scroll animations
  (particles stay static and content remains readable).

## Deployment note

Any enhancement should be built (`npm run build`) and deployed to the live site with
`./deploy.sh` (S3 `tungnd-tech-portfolio` + CloudFront invalidation `E1GCBRGE88KNVB`), then
verified at https://tungnd.tech.

## Theme system — added 2026-12-31

The site now ships a **theme chooser** in the header (and in the mobile sidebar menu) with six
themes, persisted in `localStorage` (`preferred-theme`) and applied before first paint via an
inline script so there is no flash:

- **Classic** (default) — the original handwritten pastel look, unchanged.
- **Digital** — dark tech/terminal theme: Space Grotesk + JetBrains Mono, cyan/emerald neon
  accents, grid-paper hero, glow borders and dark cards.
- **Designer** — editorial warm-paper theme: Fraunces serif display + Manrope, cream/burgundy/
  forest palette, hairline borders, sharp corners, quiet serif italic headings.
- **Sketch** — pencil-and-graph-paper sketchbook: Architects Daughter handwriting, navy ink
  with red-pencil accents, 26px graph paper grid, dashed badges and offset hand-drawn shadows.
- **Swiss Print** — International Typographic Style: Archivo black/white/red palette, uppercase
  headlines, grid-paper hero with a red diagonal block, flat square cards, no shadows.
- **Glass Sunset** — warm dusk gradient (indigo/plum/amber/pink), frosted translucent cards with
  backdrop blur, Sora type, gradient display headings, pill buttons and glowing accents.

Implementation: `src/composables/useTheme.js`, `src/components/ThemeChooser.vue`,
`src/assets/styles/themes.css` (all theme variables + scoped overrides; Classic remains
pixel-identical). Theme labels are localized in `en.json`/`vi.json`.

## Craft & Interfaces section — added 2026-12-31

A new `#craft` section (nav label **Craft**, between Skills and Domains) demonstrates interface
capability with live, working elements instead of more content cards:

- **Delivery signals dashboard** — availability status pill with pulse dot, KPI chips
  (7+ years, 50k+ daily transactions, 99.8% payment success, <200ms API), three SVG radial
  gauges (uptime / success / satisfaction) and an animated SVG bar chart of measured impact
  with hover tooltips.
- **Capabilities matrix** — real `<table>` with accessible sortable column headers
  (`aria-sort`), live text search, category filter chips, result count, empty state,
  pagination and a horizontal-scroll wrapper on small screens.
- **How I deliver tabs** — accessible `role="tablist"` tabs (Architecture / AI-augmented
  workflow / Delivery & quality) with Arrow/Home/End keyboard navigation.
- **Lazy-loaded case studies** — native `loading="lazy"` + `decoding="async"` SVG cover art
  with shimmer skeleton placeholders, IntersectionObserver `.craft-reveal` fade-ins and a
  click/keyboard modal detail view (Escape/backdrop close).
- **Accordion** — field notes with `aria-expanded` / `role="region"` wiring.
- **Copy email CTA** with clipboard fallback and a `role="status"` toast.
- **Global indicators** — top scroll-progress bar (`ScrollProgress.vue`) and nav scrollspy
  current-section highlight on desktop and mobile.
- All elements read the theme CSS variables with Classic fallbacks, so they automatically
  adapt to all six themes; all copy is localized in `en.json` and `vi.json`.

## Smooth scrolling + motion polish — 2026-12-31

- **Inertial smooth scrolling** wired with vendored Lenis 1.3.32 (`public/vendor/lenis.min.js`, MIT, loaded as a classic script before the app), initialised in `App.vue` via `src/composables/useLenis.js`; anchor navigation (`useSmoothScroll.js`) routes through Lenis so wheel + nav jumps share the same feel. Logs `[ui-design] motion mode: …` to the console.
- **Reduced-motion fix:** the user's Chrome reports `prefers-reduced-motion: reduce`; previously that turned reveals/charts into instant on/off. Now reduced mode still shows short 0.24s fades / bar + gauge fills (no loops/springs/parallax), and Lenis uses a snappier gentle lerp instead of being disabled.
- **New-element motion:** chart bars grow when the dashboard enters view (staggered), gauges fill on reveal (stroke-dashoffset keyframe), table rows + case-study cards + accordion items reveal with staggered `--reveal-delay`, accordion expands with a grid-rows transition, modal fades/scales in/out, cards lift + image zoom on hover, filters/tabs/pager/accordion buttons have press feedback, KPI tiles lift on hover, copy button lifts + presses, skeleton shimmer + status pulse remain.

### Lazy-loaded case studies — made visible (2026-12-31)

- Added a live **`X/3 images loaded` indicator** + **Replay lazy load** button so the lazy loading is
  observable: covers re-request with a new version query, show shimmer skeletons for ~0.35–0.75s
  and count up 0→3.
- Each case-study modal now has richer content (KPI highlight tiles + stack tags) and a
  **second visual loaded on demand**: a "Deeper look" detail illustration (payment dashboard /
  architecture diagram / AI workflow) fetched lazily when the modal opens, with a spinner +
  "Loading detail image…" → "Loaded on demand" status.
- New detail covers: `public/images/craft/payment-detail.svg`, `platform-detail.svg`, `ai-detail.svg`.

## Command palette, architecture panel, contact form & quick wins — 2026-12-31

- **Command palette** (`CommandPalette.vue`): `Ctrl/⌘+K` or `?` opens a fuzzy palette for jumping to sections, switching all 6 themes, switching EN/VI, toggling motion, copying email, opening the CV, opening any case study and external links; arrow/Enter/Esc keyboard navigation + footer hints. Triggered from the bottom-left dock or `palette:open` event.
- **Architecture panel** (`ArchitectureSection.vue`, nav "Stack"): interactive diagram of the **earlier full-stack tungnd.tech platform** (doantu-v2): Nginx + Certbot edge → Vue 3 SPA / Laravel 10 API (PHP 8.3, JWT) / Go 1.21 AI service (Gemini/OpenAI/Groq failover, Redis cache) / Laravel queue worker / 7-runtime polyglot lab → MySQL 8 (2 schemas), Redis 7.2, MinIO S3, AI providers. Clickable nodes with detail panel, real facts (17 containers, 5 networks, 7 runtimes, 3 providers), animated flow connectors, repo link, plus footnote explaining current S3 + CloudFront static setup.
- **Contact form with validation** (`ContactSection.vue`): accessible form (name/email/message, honeypot, inline validation, aria-invalid/describedby, char count, sending spinner, success state, error banner with mailto + copy-draft fallback) posting to a **public AWS Lambda Function URL** (`src/config.js`, no credentials in browser). Lambda validates again, stores each submission in DynamoDB table `tungnd-contact` and sends a notification via SES using its IAM execution role. CORS allows `tungnd.tech`, `www.tungnd.tech`, `localhost:4173`.
- **Quick wins:** `UtilityDock` (bottom-left): command palette trigger, **Motion Full/Reduced toggle** (persisted `preferred-motion`, updates `html[data-motion]`, restarts Lenis with 0.09 vs 0.16 lerp, switches CSS between full and 0.24s short transitions), and live **Ho Chi Minh City local time** chip. **Skip-to-content** link added in `App.vue` (visible on focus) + `main#main-content`.
- **Runtime motion preference:** inline script in `index.html` sets `data-motion` before paint from localStorage or system `prefers-reduced-motion`; `useMotionPreference.js` + `useLenis.js` `restartSmoothScroll()` keep scroll + animations in sync when toggled.

## Fixes & refinements — 2026-12-31 (later)

- **Section heading size fix:** `.section-size--small` moved into global `main.scss` (same responsive clamp scale as Skills), so Craft and Stack headings now render at the same large scale (verified 230.4px at 1440, matching Skills).
- **Contact form copy simplified:** removed AWS jargon from visitor-facing subtitle/privacy text (now plain "Tell me a little…" / "Your details are only used to reply to you"); technical details live in README + architecture panel. Backend: SES domain `tungnd.tech` verified with DKIM in Route53, sender switched to `Tung Nguyen <hello@tungnd.tech>` (Reply-To visitor), IAM policy allows both identities, Lambda now records `emailSent` / `emailMessageId` / `emailError` on each DynamoDB row and logs outcomes. Previously IAM only allowed the gmail identity, so domain-sender mail failed until policy update (verified live emailSent=true).
- **Stack section is now a real flowchart:** SVG edges with arrowheads + animated request/data dash flow + support dotted links, 12 clickable HTML nodes positioned over the canvas (Client browsers → Nginx + Certbot → Vue 3 SPA / Laravel 10 API / Go AI service / Polyglot perf lab → Queue worker → MySQL / Redis / MinIO / AI providers), legend, tap hint, detail panel, horizontal scroll on mobile. Matches the earlier doantu-v2 InfrastructureDiagram topology.

## Styled contact notification email — 2026-12-31

- Replaced the plain-text SES notification with a branded **HTML email** (plain-text fallback kept) generated by `infra/lambda/email_template.py` and sent from the Lambda handler (`infra/lambda/index.py` tracked in the repo).
- Design: cream page background, gradient brand header ("TungND" serif + "NEW ENQUIRY"), sender name + clickable email, soft lavender message card with cyan accent bar, gradient "Reply to {name}" mailto button, received time in UTC+7, source link, message ID and footer. All inline CSS + table layout (Gmail/Outlook friendly), mobile responsive max-width 600px; user input HTML-escaped and newlines preserved.
- Verified live: Lambda returned `emailSent=true` with SES MessageId; test notification delivered to inbox.

## Stack flowchart refinements — 2026-12-31

- Node explanations are now a **desktop-only anchored popover** next to the clicked node (position clamped to viewport, arrow pointing at node, close × / outside click / Esc / scroll closes it). Removed the inline detail panel under the diagram.
- **Mobile:** tapping a node opens a **bottom sheet** (slide-up drawer with handle, backdrop, scroll-locked via Lenis stop, close × / backdrop / Esc) — more natural on small screens than a tiny anchored popover.
- Flowchart made more technical: **orthogonal right-angle connectors** (solid for request/data flow, dashed only for Certbot->Nginx ACME support), **12 labeled edges** with technical labels (`HTTPS :443`, `ACME TLS cert`, `GET / · SPA`, `/api/*`, `/ai/*`, `/perf/* · /api/omr/*`, `SQL :3306`, `dispatch jobs`, `S3 API :9000`, `queue :6379`, `cache :6379`, `LLM HTTPS`), arrowheads, subtle animated flow pulse on solid lines, and updated legend.

## Growth sprint — discovery, conversion & resilience (2026-12-31)

- **Prerendered multipage site** (`scripts/prerender.py` via Playwright): 9 public routes × EN/VI = 18 static HTML pages written to `dist/<route>/index.html` with per-page title/description/canonical/OG/Twitter/hreflang + JSON-LD (WebSite, ProfilePage, Person, FAQPage, Service, Blog/BlogPosting). `sitemap.xml` (18 URLs with hreflang alternates) + robots sitemap line + 1200×630 `og-image.png` generated by `scripts/generate-og.py`.
- **CloudFront routing:** Function `tungnd-rewrite-index` (`infra/cloudfront/rewrite-index.js`, viewer-request) rewrites `/path` and `/path/` → `/path/index.html`; attached via `scripts/setup-cloudfront-function.sh`. Language routes use `/vi/...` path prefix; language toggle navigates between locale paths.
- **New SEO/conversion pages:** `/services` (4 productized packages, process, FAQ, CTAs → contact prefill), `/hire/laravel-developer-vietnam`, `/hire/php-solution-architect`, `/hire/ai-augmented-developer`, `/notes` + 2 articles (`/notes/aws-full-stack-on-pennies`, `/notes/ai-augmented-delivery`), `/resume` (ATS printable, links to `/resume.txt`, `/resume.json`, `/tung-nguyen.vcf`). Shared footer with internal links, share buttons on pages/contact.
- **Conversion kit:** header CTA + hero + services/hire CTAs = "Book a call" routing to the contact form with topic + preferred date/time (UTC+7 note); `HireBar` (dismissible desktop sticky bar after 2.6s: Book a call / Download CV / Copy email); `LeadModal` exit-intent / scroll / timer offer for CV pack (fires once per session, suppressed near/inside the contact form so it never blocks submissions); `AiTwin` floating scripted assistant (EN/VI keyword answers + chips + Book a call/CV CTA, zero external API/key).
- **Contact backend extensions:** contact payload now carries `topic`, `preferredDate`, `preferredTime`, `service`, `ref`, UTM fields, `page`; Lambda stores them and includes them in the HTML/text email (dynamic badge/subject: New enquiry / Job opportunity / Call request / Project enquiry / Audit request). New Lambda kinds: `cv_request` (stores lead + owner email + auto-reply with CV links) and `event` (analytics into DynamoDB `tungnd-analytics`, TTL 90 days). SES production access enabled (`ProductionAccessEnabled=true`) → auto-replies to visitors work; `autoReplySent`/`autoReplyError` stored on rows. IAM policy extended to `tungnd-analytics`.
- **Frontend analytics/UTM:** `useAnalytics.js` captures `utm_*`/`ref` in localStorage, sends pageviews + events (book_call_click, cv_download, share, contact_submit, lead_modal_open/submit, ai_twin_open/message, hire_bar_*, copy_email) to the same public Lambda endpoint; contact rows keep attribution.
- **Gotchas:** vue-i18n treats `@` as linked-message syntax → literal emails in messages must be `{'@'}`; LeadModal must skip triggers when contact form is within ~2 viewports or `#contact` hash; header CTA width still fits at 1440 after label change.
