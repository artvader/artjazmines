# Project Map

## Current application
Vue 3 / Nuxt 4 with Tailwind CSS 4. Active source is app/, routing is app/pages/, and nuxt.config.ts owns static prerendering. The former standalone index.html and original React scaffold are archived in legacy/ and not built. Earlier standalone/CDN/no-build descriptions are superseded by the requested migration.

## Rendering and routes
Home (/) retains hero, career statistics, About, Services, Portfolio and Contact. /about, /services, /portfolio and /contact compose the same section components as real visitor pages with one h1 each. All navigation and hero actions use clean dedicated paths with no hashes; Home remains fully scrollable. All routes prerender actual HTML for search and no-JavaScript content access. SEO composable owns titles, descriptions, canonical/social metadata and Person/page JSON-LD. robots/sitemap are build-generated server routes; error/fallback HTML is noindex. Canonical domain defaults to artjazmines.pages.dev and is build-time configurable.

## Components and data
app/components/: SiteHeader (native modal side drawer/scrim, focus loop, Escape/scrim close, scroll lock), SiteFooter, HeroSection, BadgeStage, StatsSection, About/Services/Portfolio/ContactSection, SurfaceCard, SectionHeading, ServiceCard, ProjectCard, ContactForm and SocialLinks.
app/data/portfolio.ts owns content; brand.ts owns the official wordmark reference. Current statistics are user-confirmed 20+ years frontend/UI development, 12 web technologies/tools from the shared inventory, fourteen years enterprise UI engineering at Xuenn. The earlier conservative 16+ estimate is superseded by the user's correction.

## Visual system
app/assets/css/tokens.css uses Tailwind @theme for named colors, typography, base spacing, semantic section/header/gutter spacing, shape and container width. main.css holds art-directed styles, masks, responsive behavior and native Tailwind @apply layouts. Page fonts remain Clash Grotesk/Satoshi per DESIGN.MD; badge typography remains Lato/Koulen/Lekton. Card borders are white 2.5%; focus uses color/fill/brightness, never rings/outlines/borders. Hamburger/close icons have transparent background in all states.

## Interactive badge
app/lib/badge.js loads npm Three.js 0.180/Cannon-es 0.20 on mount. BadgeStage owns lifecycle disposal: abort listeners, disconnect resize/visibility observers, cancel animation, release drag, dispose geometries/materials/textures/renderer. Document hit testing excludes header and an open modal drawer. The right-column anchor remains separate from the viewport-wide canvas/view offset, preserving unclipped swings. Mobile badge remains first above hero copy. Desktop fine-pointer hover softly tethers the exact hit point and releases after 80px cumulative cursor travel, rearms after leaving, and yields to explicit dragging; coarse/touch/reduced motion are excluded. Badge Contact/GitHub/LinkedIn rows replace the older four-link back, with Contact navigating to /contact. Keyboard flip/reset retained; offscreen simulation pauses.

## Assets and contact
Approved images are local, cacheable public/assets files, extracted from previous embedded data without changing pixels. Active public assets reduced from 74.2 MiB to 1.18 MiB by archiving unused media in legacy/public. Hero texture is full viewport width; Services uses digital-fire imagery and Contact sine-wave imagery. ContactForm owns native Formspree POST plus enhanced fetch busy/timeout/retry/status, hidden honeypot and unmount cancellation. No receiving address in public markup. Tests must change action to a dummy URL AND intercept fetch; an early restart-time test reached the native fallback and may have delivered a test inquiry (disclosed).

## Verification and deployment
npm run typecheck, npm run lint, npm run build (nuxt generate), npm test. Four node:test checks validate actual generated HTML metadata/headings/indexability, homepage/routing, contact/privacy/assets and sitemap/robots/fallbacks. Deploy .output/public to static hosting; no production Node server required. No deployment or commit requested. Upstream Nuxt tooling has source-map/cache-driver warnings and archive/glob audit advisories; documented in README rather than masked with speculative overrides. Physical mobile feel remains untested; browser emulation used.

## Header and drawer refinements
The sticky header is transparent with a gradient-tinted, masked backdrop blur that weakens toward its lower edge. Drawer tagline is pushed to the bottom by flex layout with a 24px inset; short screens can scroll. No fragment navigation remains, including hero actions, skip-content and back-to-top controls.

## Ambient motion and footer
ServicesEmbers uses fixed, hydration-safe CSS particles (18 desktop/12 mobile). Contact texture stays static; ContactWaves provides three independently flowing SVG sine curves above it and beneath the form. useAmbientMotion pauses both offscreen/hidden and honors reduced motion, with observers/listeners disposed on unmount. The separate wave overlay clips its own overflow without clipping Contact UI. Footer starts Home; BackToTop is a conditional 48px fixed up-icon button with accessible label and main-focus restoration.

## Card shape
User-confirmed card radius: --radius-card: .5rem (8px at default root size), shared by all surface cards and project-preview inset corner. Supersedes reference 6px rounding.

## Footer style ownership
SiteFooter.vue now owns layout/typography/spacing with normal Tailwind utilities; no legacy footer selectors in main.css and no important class modifiers. Footer branding is separate from header .brand rules. Default paragraph margins/anchor styles/image sizing are in @layer base so utilities win normally. User's stacked left-aligned logo and small translated tagline preserved.

Active styling ownership (2026-12-08): component Tailwind utilities; unique classes are hooks only. CSS holds tokens/fonts/keyframes. Shared class merging lives in app/utils/classes.ts and app/composables/useUtilityClasses.ts; PageContainer/PrimaryAction own common defaults. This supersedes earlier main.css selector ownership.

Navigation motion: app.vue curtain + usePageCurtain.ts own Nuxt page transition hooks (out-in, no appear). Header/footer persist; Home has one transitionable root. Reduced-motion bypasses sweeps.

Supersedes curtain navigation implementation: app.vue owns Tailwind-class Vue transitions (120ms fade out, 300ms fade/lift in). usePageCurtain and overlay removed. Home root retained. No first-load animation; reduced-motion disables it.

Page transition timings now 200ms out / 500ms in (supersedes 120/300ms).

Typography/grouping (2026-12-08): supporting scale 12/16/24/36px; oversized responsive hero retained. Narrow section headings24px. Content spacing6/12/24/48px; desktop sections96px/mobile48px. Supersedes earlier varied typography and spacing values; README/AGENTS record ownership and exceptions.

DESIGN.MD now consolidates current portfolio decisions and explicitly supersedes the original beehiiv reference catalog. Consult its current rules before older historical descriptions in these notes.
