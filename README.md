# Art Jazmines portfolio

A Vue 3 / Nuxt 4 application with Tailwind CSS 4, a prerendered scrolling homepage, four dedicated pages, and an interactive Three.js/Cannon-es studio pass. The current design follows DESIGN.MD, with the user-approved hero artwork, digital fire in Services, sine waves in Contact and subtle card surfaces.

## Develop and verify

```sh
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
npm test
npm run preview
```

Build generates **`.output/public`** for static hosting. Deploy that directory, not the repository root or the old Vite `dist` directory. Opening a source HTML file directly is superseded by this Vue migration. No Node server is needed in production.

## Pages and navigation

- `/`: full scrolling hero, career statistics, About, Services, Portfolio, Contact.
- `/about`, `/services`, `/portfolio`, `/contact`: real dedicated pages, linked visibly in the footer and used by navigation away from Home.
- Header, drawer, hero actions and footer use clean paths such as `/services` and `/contact`, without hash routing. Home retains all scrollable sections. Back-to-top and skip-content controls work without adding fragments. Visitor and crawler content are identical.
- Mobile uses a native modal side drawer with a scrim, focus cycling, Escape/scrim close, restored trigger focus and background scroll locking. The two-line tagline stays at the drawer bottom with flex layout. Its hamburger and close icons have no fill background, border or outline; focus changes icon color.

## Components and content

`app/components/` owns header, footer, hero, badge stage, statistics, page sections, reusable surface/service/project cards, section headings, social links and the contact form. The route files in `app/pages/` compose them without copying section content. `app/data/portfolio.ts` owns projects, services, navigation and statistics; `app/data/brand.ts` owns the official logo asset reference.

The badge loads Three.js/Cannon-es only when it mounts on Home. On a fine mouse pointer, moving over it briefly tethers the exact hit point with a softer constraint; it releases after 80 pixels of cumulative cursor travel and rearms after leaving the card. Explicit dragging takes priority. Hover tethering is disabled for touch/coarse pointers and reduced-motion preferences, and cancels on scroll, blur, resize, hidden/offscreen state or an open drawer. The badge back contains Contact, GitHub and LinkedIn only; its Contact action navigates to `/contact`. `app/lib/badge.js` preserves exact-point dragging, flinging, click/keyboard flip, woven strap physics, the portrait, fire-A artwork and expanded viewport drawing plane. It removes listeners/observers, stops animation and disposes graphics resources on route exit. Below 768px the badge stacks above the headline; wider layouts keep it on the right.

Receiving email addresses are absent from active page content and public markup. Contact uses the existing Formspree endpoint `https://formspree.io/f/meaeelvj`, required name/reply-email/message, `_gotcha`, native POST before hydration, duplicate in-flight protection, a timeout and accessible status messages. Failed requests preserve entered values. Do not run real submissions as automated tests; use a dummy form action plus intercepted fetch. A test during migration reached the native fallback while the dev server restarted and may have delivered a test inquiry; subsequent checks were safely simulated.

## Design tokens

`app/assets/css/tokens.css` uses Tailwind `@theme` as the shared source:

- `--color-*`: named canvas, surfaces, text, accents, button states and extra-subtle card edges.
- `--spacing`: quarter-rem base for native Tailwind spacing utilities, plus semantic section/mobile-section/gutter/header sizes.
- `--font-display`, `--font-body`, `--text-*`: Clash Grotesk display, Satoshi UI/body and typography scales. The printed badge retains Lato/Koulen/Lekton.
- `--radius-card`, `--container-content`: shape and content width.

Element styling is owned by ordinary Tailwind utilities in each Vue component, including materials, masks, responsive layouts, focus/hover states and decorative layers. Unique class names are retained only as semantic hooks, with no selector rules attached. `main.css` contains imports only; Tailwind scans the active app rather than legacy archives. The sticky header uses local pseudo-element utilities for its fading backdrop blur. Focus/active cues use colors, fills or brightness without outlines, rings or added borders. Images are local cacheable files in `public/assets/`, preserving original pixels. Unused source/media are retained in `legacy/`, outside deployment.

## SEO and production domain

Nuxt prerenders content into HTML, with one h1 per page, unique titles/descriptions, self canonicals, Open Graph/Twitter cards, Person/page structured data, accessible internal links and descriptive image alternatives. `server/routes/` generates a sitemap and robots.txt during the static build. Fallback/error pages are noindex; real pages are indexable. These measures make content discoverable but do not promise search rankings.

The default production URL is `https://artjazmines.pages.dev`, taken from the existing portfolio. Set `NUXT_PUBLIC_SITE_URL` **before building** for another domain; `.env.example` documents it. Hosting must serve generated route directories and the generated 404 page; do not add a blanket SPA rewrite that turns unknown paths into 200 responses. Submit the published sitemap to search tools after deployment if desired. No deployment was performed in this task.

## Checks and known limits

`npm test` checks the generated HTML without executing JavaScript: unique metadata/canonicals, headings, indexability, all homepage sections/project cards, dedicated-page links, native contact action, email privacy, local image references, sitemap/robots and fallback noindex. Browser checks cover the drawer, route transitions, badge remount/keyboard flip, responsive layout and simulated contact states.

Upstream Nuxt build tooling currently emits CSS-sourcemap/cache-driver warnings and npm audit reports advisories in its archive/glob dependencies (9 moderate, 1 high). A nonbreaking audit fix did not resolve them; no untested dependency overrides or forced framework downgrade were applied. The deployed artifact is static HTML/CSS/JS, with no Nitro server or archive extractor deployed. The Three.js engine remains a sizeable, deferred homepage-only chunk.

## Stack inventory and ambient motion

The stack statistic is derived from `webTechnologies` in app/data/portfolio.ts: HTML, CSS, SCSS, JavaScript, Vue, Angular, React, Tailwind CSS, Bootstrap, WordPress, PHP and Storybook. The label is **Web technologies & tools**, because this list includes languages, a CMS and tooling as well as frameworks/libraries. The list appears with the statistic and feeds the About skills inventory; Figma/design systems are additional design capabilities, outside that twelve-item count.

ServicesEmbers renders 18 deterministic CSS particles (12 on phones), sized 4-6px with a soft glow. Independent linear ascent and eased alternating horizontal sway create winding upward paths behind the service content. Contact keeps its original sine-wave image static. A separate ContactWaves SVG layer carries three seamless flowing sine curves at 18/24/30 seconds, with different amplitudes/phases and one reversed direction. The decorative layer clips its own overflow. useAmbientMotion shares offscreen/document-visibility/reduced-motion lifecycle handling between the two sections. Reduced motion hides decorative particles and keeps the Contact artwork and added wave curves static.

Footer navigation starts with Home. BackToTop is a separate accessible 48px floating up-arrow button, shown after 400px scrolling, hidden under the drawer, and returns focus to main content without adding a URL hash. Footer navigation reserves room beside it.

All active element styling now follows the same ownership rule as the footer: utilities live in their Vue component, not in external or scoped selectors. The shared defaults are in SurfaceCard.vue, SectionHeading.vue, PageContainer.vue and PrimaryAction.vue. useUtilityClasses and tailwind-merge make caller classes win over conflicting defaults without important modifiers; semantic hooks remain. The ordinary Tailwind preflight owns element defaults.

## Utility-only styling ownership

Typography uses 12px labels, 16px body/controls, 24px card headings and 36px section headings/statistics. The large responsive hero display is the intentional exception. Section headings use 24px on the narrowest screens. Use weight and color for emphasis instead of adding nearby font sizes.

Content spacing follows 6/12/24/48px (`1.5`, `3`, `6`, `12` in Tailwind), with 96px desktop section separation and 48px on mobile. Keep related content closer than distinct groups. Canvas geometry, image crops and accessible control hit targets have independent sizing requirements.

- `app/app.vue` owns HTML/body appearance classes; the standalone error root repeats that appearance for error rendering.
- `app/components/*.vue` owns element styles, including `before:`, `hover:`, `focus-visible:`, responsive, state and motion variants. Keep existing semantic class hooks, but do not add selector rules targeting them.
- `tokens.css` contains palette/spacing/type/shape and named gradient/image/shadow tokens. The card gradient uses `@theme inline` so per-card bloom variables resolve on the card itself.
- `fonts.css` contains font-face declarations; `animations.css` contains named keyframes. Those declarations are referenced by utilities, not selector rules.
- Runtime CSS variables carry only calculated values such as the expanded badge canvas dimensions, ember position/size/timing, or wave timing. Actual properties consuming them are utility classes in the owning component. Cursor and modal-scroll-lock states use body data variants rather than imperative inline styles.
- Shared components merge utility overrides with defaults. For example `<SurfaceCard class="p-4 rounded-xl" />` replaces conflicting defaults without `!`; nonconflicting semantic hooks remain. Typography aliases are registered with the merger, and color/font-size names are distinct (`text-body` is a color, `text-base` is the body size).

`npm test` also guards this ownership contract: utility overrides win, semantic hooks survive, and active CSS has no component selectors, `@apply`, media rules or important overrides. Current statistics details remain hidden via plain `hidden`, honoring the user's latest edit.
