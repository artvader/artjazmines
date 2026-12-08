# Learning Progress

## Interactive studio pass (2026-12-08)
- User supplied the direction: a single-file Three.js/Cannon-es swinging ID badge, exact-point mouse/touch dragging, fling momentum, click-to-flip, glossy card, fabric strap and contact links.
- Confirmed: replace root index.html; X account artvader; use projects from the live artjazmines.pages.dev portfolio; AI drafts bio. This answered the presented implementation scope.
- Implemented: 12 physical strap segments, rigid badge, point-constraint dragging, fixed 120 Hz simulation and damped swivel torque. Continuous ribbon mesh follows the chain; canvas textures and embedded stock portrait keep the page self-contained.
- Explained: an off-center physical grab creates tilt/twist; release retains velocity. CDN modules allow direct-file opening without a build.
- Verification: direct file and HTTP loading, actual browser click and mouse drag with trusted pointer capture/release, synthetic touch drag and release momentum, all four back link regions, contact focus restoration, desktop/mobile portrait/landscape overflow checks, clean final browser console, npm run build.
- No learner engineering reasoning assessed; supplied requirements are not evidence of demonstrated understanding.
- Onboarding remains incomplete and may resume when relevant. No design or implementation checkpoint is pending for this scope.

## Real portrait (2026-12-08)
- User requested replacing the placeholder with their supplied photograph.
- Used the lower-left front-facing view, cropped through native canvas rendering and embedded as JPEG. Original colors retained; placeholder label and unused silhouette removed. No image regeneration used.
- Build passed; badge appearance checked in browser. This is a presentation asset change, with no new architectural decision or learning checkpoint pending.

## Full page hero and sections (2026-12-08)
- User specified layout, headline, orange palette, official fire-A logo, chest-up crop, softer lighting, sticky header, four sections, footer, and removal of visible controls. Implemented within existing single HTML.
- Explained canvas ownership: hero right column owns placement; picking maps to canvas bounds, maintaining behavior through layout and scrolling. Split breakpoint 768px; mobile stacks.
- Preserved physics and fling; focusable canvas handles Enter/Space flip and Escape reset with non-border brightness feedback. Touch default blocked only on card hit; resizing cancels active drag; offscreen simulation pauses.
- Verified production build, actual browser click/drag/capture/release, keyboard flip, sticky navigation/mobile menu, images, no overflow 320-2560px, synthetic touch-start handling, desktop/tablet/mobile visuals. No new learner reasoning assessed; no implementation checkpoint pending.

## DESIGN.MD and portrait framing (2026-12-08)
- User directed following the new DESIGN.MD for the surrounding page while keeping the badge, and flagged the cropped shoulders.
- Explained the source issue: the close-up panel already clips shoulders. Used original front-facing full-body view to produce a chest-up crop with intact shoulders, without generating new face/body pixels.
- Page now uses Clash Grotesk/Satoshi, midnight-violet palette, 6px panels, fine static borders, ghost CTAs, restrained headline gradient and one responsive three-card portfolio grid. Orange badge/physics/printed fonts preserved. Existing global non-border focus and overflow rules preserved.
- Production build, font loading, console, responsive layouts (320,390,768,1440), badge native click/drag/capture/release, keyboard controls and mobile menu checked. No new reasoning assessed; no pending checkpoint for this explicit scope.

## Badge clipping at column boundary (2026-12-08)
- User identified a cut-off angled badge at the hero-column edge.
- Explained anchor versus drawing window: keep the right-column anchor, but expand the transparent render surface to viewport width with vertical overscan. Three.js setViewOffset preserves the existing scale and perspective while removing the artificial column crop.
- Moved hit-based pointer routing to document capture because the overlay passes empty-space events to page content. Visible badge hits grab it; ordinary buttons and mobile scrolling still work. Keyboard focus targets the reserved badge stage.
- Checks: build; projected all card corners for a rotated pose crossing the old column boundary; screenshot verified complete rendering. Native pointer click/drag/capture/release, zero underlying test-button activations, real hero CTA navigation, mobile touch gating, no 320/390px overflow and clean console. Temporary harness removed. No new learner reasoning assessed or pending checkpoint.

## Live beehiiv card material, complete projects and facts (2026-12-08)
- User clarified preference for live beehiiv card backgrounds: diffuse blooms behind previews and faint edges, rather than flat panels and prominent outlines. Inspected the public site and explained that concrete difference.
- Shared surface-card CSS now owns the native layered-gradient material, with restrained text zones and per-card bloom variations. No downloaded reference textures used.
- User rejected treating the remaining four projects as shortcut links. All seven now have screenshots, overviews, relevant tools/features and destination links in a responsive asymmetric grid.
- User chose verifiable portfolio facts for statistics: 7 selected projects, 4 services (derived from actual DOM), 32 chapters scoped to Little Zhuyin. No career figures inferred.
- Clarified fire-A means the standalone emblem on badge front. Retained original fire paths, removed wordmark letters from front artwork, kept header/footer/back wordmark and existing badge physics/rendering window.
- Production build, all seven card fields/images, 7/4/32 counts, no 320/390/768/1440 horizontal overflow and clean console checked. No new engineering reasoning assessed or pending checkpoint.

## Button hierarchy refinement (2026-12-08)
- User feedback: buttons felt too ordinary. Explained that the hero primary action was too quiet relative to secondary links.
- AI implemented a stronger raised indigo primary CTA, dark secondary surface, soft pink project actions and matching mobile menu, with tighter type and subtle hover/press feedback. Labels/links/behavior unchanged. This is an implemented visual proposal, not an explicit user endorsement of those styling details.
- Verified build, 320px fit with a 12px inter-button gap, 44-48px targets, nowrap labels, native keyboard focus without border/outline, primary contrast above 5:1 and clean console. No new learner reasoning assessed; no implementation checkpoint pending.

## About card texture (2026-12-08)
- User requested visual interest through a little image texture. AI proposed concentrating original dark material detail behind the left headline and fading it before the biography.
- Used imagegen for original grain/glass-like indigo artwork, then optimized it to 1200x800 WebP (15,810 bytes). Final source saved under public/assets/images; image embedded in index.html for portability.
- Scoped a decorative pseudo-element to About, below content and non-interactive. Desktop horizontal mask protects the biography; mobile top-only mask fades downward. No copy, layout, badge or other card behavior changed.
- Build, desktop/mobile visual inspection, 320px overflow, layering/pointer behavior and console checked. No new reasoning assessed or pending checkpoint.

## Service textures (2026-12-08)
- User requested the same textured treatment for all four service cards. Reused the existing About image, embedded once as a shared CSS variable; AI chose varied crops/orientations and quieter mobile opacity. No new asset/dependency or architectural decision.
- Production build passed; desktop and 390px screenshots inspected; 320px viewport and document width both 320px. All four decorative layers have pointer-events:none, z-index:0 and mobile opacity .42. No new learner reasoning assessed or pending checkpoint.

### Body gradient (2026-12-08)
- User requested a body background gradient. Added native CSS midnight-violet linear gradient with restrained indigo/plum radial washes across the page; no extra elements or assets. Desktop screenshot inspected and computed CSS verified; 320px viewport has no horizontal overflow. Presentation-only change; no new learner reasoning assessed.

### Extra-subtle card borders (2026-12-08)
- User found card borders too strong and requested extra-subtle edges. Reduced shared surface-card white border opacity from 6% to 2.5%, covering statistics, About, Services, Portfolio and Contact. Computed browser styles verified the shared treatment across all 16 cards. No layout or interaction changes; no new learning checkpoint.

### Plain hamburger menu (2026-12-08)
- User established a global preference for plain hamburger icons, no backgrounds/borders/outlines. Replaced boxed Menu text with decorative SVG in a labeled 44px native button. Open/close labels, navigation and Escape behavior retained; focus uses icon color and explicitly transparent background. Browser checked icon, dimensions, open/Escape close and focused transparent/borderless/outline-free styles. Saved global preference in Obsidian and Codex pointer.

### Formspree contact and email privacy (2026-12-08)
- User requested reusing their Formspree contact form instead of exposing their receiving address to scrapers. Verified form ID meaeelvj in this repository src/components/Contact.tsx and separate 3dPortfolio ContactForm.tsx. Reused https://formspree.io/f/meaeelvj.
- Standalone index.html now includes labeled required name/reply-email/message fields, native POST fallback, independent enhanced submission handler, hidden _gotcha, sending/duplicate guard, 20-second timeout, accessible status, and error retry preserving text. Focus changes field fill without outlines/borders. Badge Contact now scrolls to and focuses form; removed receiving email and mailto from public HTML/artwork. Existing old React files remain unused.
- Checks: production build passed; intercepted local fetch tested expected payload/endpoint, failure retaining values, success resetting values, and re-enabled submit. No actual message sent. Browser DOM has no receiving email/mailto; 320px document width equals viewport width. Mobile screenshot inspected. Live endpoint activation/domain configuration and inbox delivery remain unverified. No deployment.

### Section spacing (2026-12-08)
- User flagged excess space between Services and Portfolio. Adjacent sections were stacking bottom and top padding. Shared .section + .section now removes the second top padding, retaining a single 96px desktop / 64px mobile section interval. Browser measured Services-to-Portfolio gap at 96px desktop and 64px mobile, with no mobile horizontal overflow. Presentation-only change.

### Hero material texture (2026-12-08)
- User requested more texture in hero. Reused shared embedded material image as a pointer-transparent hero pseudo-element beneath copy and canvas, with an elliptical fade to avoid hard image edges. Opacity .48 desktop/.32 mobile. No new assets, dependencies or clipping on badge canvas. Desktop screenshot inspected; browser confirmed pointer-events:none and mobile opacity, with no horizontal overflow at 390px. Presentation-only change; no new learner reasoning assessed.

### Badge-first stacked hero (2026-12-08)
- User requested the stacked badge above copy or behind it. Chose above for readability: mobile grid explicitly places badge in first row and copy second; removed former 24px badge top margin and gave following copy 24px top/32px bottom padding. Existing badge scale, physics and expanded drawing plane retained. Desktop remains badge on right. Browser at 390px measured badge top 64/bottom 674 and copy top 674, no horizontal overflow; screenshot inspected. Desktop right-column layout verified. No new learner reasoning assessed.

### Dramatic hero artwork (2026-12-08)
- User found the reused hero texture too faint and requested a dramatic treatment. Generated dedicated original sculptural violet/indigo glass-metal folds with magenta edge lighting and a quiet upper-left text zone. Dedicated hero image supersedes the shared About-image hero treatment; card textures remain unchanged.
- Optimized hero-material-texture.webp: 1536x1024, 127,308 bytes, embedded for standalone operation. Desktop opacity .85 with side/bottom fades; mobile .72, taller 900px crop behind badge-first hero. Decorative layer remains pointer-transparent and does not clip canvas.
- Checks: production build passed; desktop/mobile screenshots inspected; 390px viewport/document widths match; pointer-transparent layer verified. Original generated PNG retained under Codex generated_images. No new learner reasoning assessed.

### Services digital fire (2026-12-08)
- User requested digital-fire imagery in Services section background. Generated original violet/magenta filament flames with amber accents and pixel embers. Embedded optimized services-digital-fire.webp (1536x1024, 186,356 bytes), retaining source in public/assets/images.
- Section owns isolated pointer-transparent pseudo-element behind content, opacity .65 desktop/.48 mobile with top/bottom fades. Cards retain their dark texture/readability; no layout or interaction changes.
- Checks: production build passed; desktop/mobile screenshots inspected; 390px viewport/document widths match; decorative pointer-events:none confirmed. No new learner reasoning assessed.

### Edge-to-edge hero texture (2026-12-08)
- User requested extending hero artwork to browser edges. Full-width .hero-shell now owns the decorative background; existing .hero.container retains content grid, stage anchoring and canvas geometry. Removed horizontal fades, retaining lower fade and mobile text-zone dimming. Supersedes previous container-limited artwork.
- Checks: production build passed; desktop screenshot inspected, shell equals 1425px document client width while content remains 1200px; 320px shell/document/viewport widths match and mobile badge remains above copy. No new learner reasoning assessed.

### Contact sine-wave image (2026-12-08)
- User requested sine-wave imagery in Contact section background. Generated original fine violet/indigo line ribbons with magenta accents and dark center. Optimized contact-sine-waves.webp (1536x1024, 81,700 bytes) embedded in index.html; maintenance asset retained in public/assets/images.
- Shared section decoration rules with Services; Contact owns its image/crop/opacity (.85 desktop/.65 mobile), with edge fades behind existing form panel. Formspree handler unchanged.
- Checks: production build passed; desktop/mobile screenshots inspected; 390px viewport/document widths match; decoration pointer-transparent and original Formspree action verified. No live form submission sent. No new learner reasoning assessed.

## Vue/Tailwind, routing and SEO migration - initial checkpoint (resolved below, 2026-12-08)
- User requested converting current portfolio to Vue.js/Tailwind with reusable components, spacing/color/typography tokens, routing and SEO. Current live design is standalone index.html; existing package/config still React/Vite. No migration code changed yet.
- Routing scope question pending: retain full scrolling homepage plus separate section pages, or Home hero only with separate About/Services/Portfolio/Contact pages. Need settle route/content model and rendering approach before implementation checkpoint under VibeWise. No framework decision confirmed beyond user-requested Vue and Tailwind. Preserve badge physics, unclipped viewport canvas, generated imagery, mobile badge-first layout, plain hamburger, Formspree/privacy and focus preferences.

### Hiring-focused statistics (2026-12-08)
- User requested replacing project/service/chapter totals with frontend tenure, framework knowledge and another supported hiring statistic. Source: vault 02 - KNOWLEDGE/CAREER HISTORY.md (career conversations, early roles confirmed 2026-11-04).
- Published 16+ years frontend/UI engineering (formal engineering roles since January 2010), 4 frameworks and libraries (Vue, Angular, React, Tailwind CSS; explicitly avoids calling every item a framework), and 14 years enterprise UI engineering at Xuenn (May 2012-June 2026). Career includes Associate Principal Engineer (UI); no claim all 14 years held that title. Broader web/design work starts 1999; did not equate all of it with full-time frontend engineering. Prior 7/4/32 statistics requirement is superseded. Removed obsolete DOM project/service counter writes.
- Checks: production build passed; browser confirmed 16+/4/14 and labels; 320px document width equals viewport width. Vue/Tailwind/routing/SEO migration still pending route choice from previous checkpoint, not cancelled by this change.

## Vue migration implementation (2026-12-08)
- User explicitly chose full scrolling Home plus dedicated pages and a mobile side drawer with scrim, and corrected frontend tenure to 20+. Those resolve the earlier route choice; do not reopen it. Nuxt static generation was the AI implementation choice within the requested Vue/Tailwind/SEO scope, not demonstrated learner architecture reasoning.
- Converted live design into Vue components/data and Tailwind @theme spacing/color/typography tokens; routing and prerendered SEO metadata, canonical/social cards, Person/page schema, sitemap, robots and fallback noindex implemented. Badge physics preserved with route lifecycle cleanup, mobile badge-first arrangement and viewport rendering. Formspree privacy retained.
- Archived previous clean React scaffold and standalone design rather than deleting them, plus unused media outside deployment. Active public asset footprint 1.18 MiB vs 74.2 MiB. User's latest 20+ figure supersedes the earlier 16+ conservative estimate.
- Checks: typecheck/lint/build and four generated-HTML SEO tests pass; browser desktop fidelity, drawer Escape/focus loop/scroll unlock/scrim close, section scroll, dedicated portfolio route, badge remount/keyboard flip and safe simulated form failure/duplicate guard/success tested. An early form test ran during Nuxt restart before hydration and may have delivered via native POST; disclosed and corrected tests to dummy action plus fetch interception.
- README documents output directory/domain setting, component/token ownership, archive and upstream toolchain warnings/audit advisories. No deployment/commit. No design or implementation checkpoint pending for this scope; onboarding remains incomplete and no new learner reasoning assessed.

### Final static preview verification (2026-12-08)
- Serving generated .output/public at http://localhost:4173 (old root preview replaced). Production Home hydrated, badge initialized, statistics 20+/4/14 confirmed; 320px viewport/document width match and badge remains above copy. Direct /about/ loaded correct HTML/title/canonical without a Node app server, no receiving email and clean console.
- Native desktop click on visible badge flipped it, with pointer capture/release and zero underlying target activation. Native drag captured/released and did not flip. Keyboard reset and prior trusted Enter flip passed. Temporary browser-only probes were removed and page reloaded. Drawer Shift+Tab explicitly cycles from close to Contact, Escape restores trigger and unlocks scroll; scrim dismissal passed.
- Final generate and all four SEO tests passed after lifecycle cleanup guard. Typecheck and lint passed. README contains remaining upstream tooling/audit limits. No deployment or commit; project notes saved.

### Clean routes, fading header and hover badge (2026-12-08)
- User requested no # routing, semi-transparent header with downward-weakening backdrop blur, X/Twitter removed from badge, a hover grab/release effect, and drawer tagline pinned at bottom. Clean paths now used by all navigation and hero CTAs, including Home; Home keeps all scrollable sections. This supersedes earlier header-on-Home hash scrolling. Skip-content/back-to-top are non-fragment controls; schema fragment IDs remain semantic identifiers, not routing.
- Header uses isolated pointer-transparent tinted backdrop pseudo-layer with 24px blur and downward alpha mask, extending 24px below header. Header tints use color tokens. Drawer is a flex column, tagline has auto top margin/zero bottom margin; measured 24px from viewport bottom on 390px mobile, no horizontal overflow.
- Badge back now three evenly spaced Contact/GitHub/LinkedIn rows, shared row dimensions for artwork and UV picking. Contact delegates to Nuxt /contact navigation. Website social X link remains because removal was badge-specific.
- Mouse hover creates a softer 45-force point constraint at exact raycast hit; releases after 80px accumulated cursor travel and rearms after leaving the badge. Explicit drag cancels hover and retains 180-force grab/capture. Hover releases on scroll/blur/resize/hidden/offscreen/open drawer and is disabled for coarse/touch and reduced motion. No new visible controls added.
- Checks: typecheck/lint/static generation/four SEO tests passed; SEO tests now reject hash href navigation. Native browser hover stayed held at 30px and released at 90px without flipping. Native click while hover-held flipped with capture/release; native drag captured/released without flipping; zero underlying target activations. Reduced-motion and touch checks remained idle. Badge back screenshot confirmed three links; clean drawer /services navigation and header mask verified. Temporary browser probes removed/reloaded. No deployment/commit; no new learner reasoning assessed.

- Final UV-link check: native click on the badge back Contact row navigated to clean /contact with the correct heading and clean console. Production preview restored to Home.

### Expanded stack, ambient motion and footer FAB (2026-12-08)
- User challenged four-framework count and explicitly named Bootstrap, WordPress, HTML, CSS and SCSS; requested rising embers in Services, gentle Contact wave animation, Home first in footer and icon-only back-to-top FAB.
- Replaced narrow statistic with 12 Web technologies & tools from shared webTechnologies array: HTML, CSS, SCSS, JavaScript, Vue, Angular, React, Tailwind CSS, Bootstrap, WordPress, PHP, Storybook. Added items named by user and other skills documented in Career History. This supersedes the four-framework statistic; languages/CMS/tooling are not mislabeled frameworks. Full list in statistic detail and About inventory, with Figma/design systems separate from the twelve-item count. Twenty-plus tenure and fourteen-year enterprise figure retained.
- ServicesEmbers renders deterministic CSS spans (18 desktop/12 mobile) as warm/pink glowing particles rising behind content, clipped within decorative overlay; container-height units adapt travel to section height. Contact background gently translates/scales/shears over 16 seconds, with section overflow clipped to avoid horizontal overflow. Shared useAmbientMotion owns intersection/document visibility/reduced-motion lifecycle; pauses offscreen/hidden, disables particles and leaves wave static for reduced motion. No added packages/assets.
- Footer Home is first. Removed text back-to-top from footer navigation; new accessible 48px fixed circular up-icon button appears after 400px scrolling, hides while drawer open, scrolls without URL hash and restores focus to main content. Footer nav reserves horizontal space to avoid overlap.
- Checks: typecheck, lint, static generation and all four SEO tests passed. Tests now check expanded stack labels and Home-first footer order. Browser verified ember/contact transforms changing when visible and pausing offscreen; reduced-motion particles hidden/wave static. Production mobile Services has 12 moving particles and no overflow; native Enter on FAB returned to scrollY0/main focus without hash, measured 48px, border/outline zero and icon-only. Clean console; mobile footer screenshot inspected. No form submission, deployment or commit; no new learner reasoning assessed.

### Larger winding embers (2026-12-08)
- User requested bigger embers and more wavy ascent. Doubled source sizes to 4/6px and increased glow to 12px. Split motion into independent linear vertical translate/scale/fade and eased alternating horizontal sway, avoiding angular zigzags and extra wrapper elements. Sway uses each particle's existing drift amplitude and a third of its rise duration. Counts, pause/reduced-motion behavior and pointer transparency retained.
- Checks: production generate and all four SEO tests passed; production browser measured 4px/6px widths, two running animations with changing horizontal transform and vertical translate, no horizontal overflow. No new learner reasoning assessed; no deployment/commit.

### Separate flowing Contact waves (2026-12-08)
- User clarified original Contact texture should stay static, with two or three additional flowing sine waves. Removed all animation/transform from original pseudo-background. New ContactWaves decorative SVG layer has three mathematical sine paths, with two identical periods for seamless half-width loops at 18/24/30 seconds, different amplitude/phase/color and one reverse direction. It is above texture/below form, pointer-transparent, clips its own overflow; no new raster assets/dependencies.
- Reused Contact motion-visibility state to pause SVG animations offscreen/hidden. Reduced motion keeps curves and original texture static. Earlier whole-image drift/shear is superseded, and section-wide clipping removed because only the decorative layer needs clipping.
- Checks: typecheck/lint/static generate and all four SEO tests passed; production desktop screenshot inspected; browser confirmed three changing SVG transforms while original background transform stays constant and animation is none. Mobile reduced-motion reports no animations on all three curves and no horizontal overflow. No new learner reasoning assessed; no deployment/commit.

### Centered Contact waves (2026-12-08)
- User approved the separate wave treatment and asked to raise it into the middle. Shifted all three sine baselines upward by 170 SVG units to 215/250/280 in the 500-unit viewBox. Original texture and motion speeds/phases unchanged. Browser bounds place the combined wave band around 35-61% of section height. Production generate and all four SEO tests passed; static texture confirmed.

### Shared 8px card rounding (2026-12-08)
- User requested all cards use an 8px-equivalent border radius. Changed shared --radius-card from .375rem to .5rem; root --radius alias carries this consistently to surfaces. Project preview inset corner now uses the same token instead of hardcoded 6px. This supersedes DESIGN.MD's earlier 6px card rounding.
- Production generation passed. Browser measured all 16 surface cards at 8px and project-preview top-left corners at 8px. No new tests for this reversible token-only visual change; no new learner reasoning assessed.

### Footer Tailwind ownership cleanup (2026-12-08)
- User edited footer branding into a left-aligned column with a small translated tagline and needed !items-start/!text-xs to beat global CSS. Requested removing the original conflicting rules. Preserved that latest layout and removed both important modifiers.
- SiteFooter.vue now owns footer layout, spacing, typography, image dimensions, links and hover with ordinary Tailwind classes. Removed all legacy .site-footer/.footer-top/.footer-bottom/.footer-tagline selectors including mobile rules from main.css. Footer link no longer uses header's .brand class; header styling unchanged. Footer image preserves 152x60 desktop/142x56 mobile sizes. Relevant paragraph margin, anchor and image defaults moved to @layer base so utilities can override them normally.
- Browser desktop measured footer align flow-start, tagline 12px, logo 152x60, no important classes. Temporarily swapping ordinary items-start to items-center and text-xs to text-sm yielded center/14px, proving the cascade fix; restored afterwards. Final production build and four SEO tests passed; typecheck/lint passed. Updated footer-nav test extractor to tolerate attribute order/classes while retaining Home-first assertion. Static HTTP check returns 200. A later screenshot/mobile browser recheck hung in the tool and was stopped; do not claim a new mobile visual check. No deployment/commit or new learner reasoning assessed.

### Component-local Tailwind ownership (2026-12-08)
- User requested all active styling use Tailwind utilities while keeping unique semantic class hooks. Converted active component/layout/responsive/pseudo-element/interaction styles into Vue templates; removed selector-based styling from main.css. This supersedes earlier global selector styling descriptions.
- Shared CSS now contains imports, design tokens, font faces and animation keyframes only. Runtime styles carry CSS variables for badge geometry and animation parameters. Existing hooks remain available without hidden CSS rules.
- Added class merging for shared components so caller utilities replace defaults without important modifiers; extracted PageContainer and PrimaryAction for shared ownership. Preserved footer layout, hidden statistics details, hidden Contact label, textures, animations and badge interactions.
- Checks: typecheck/lint passed; final production generation and seven tests passed, including utility replacement and selector-ownership checks. Browser checked 320/768/1440 widths without horizontal overflow, all cards 8px, corrected About heading line-height, badge initialization, three running Contact waves and clean console. Earlier mobile drawer, focus trap, reduced motion and visual comparisons passed. No live form submission during this task. No deployment or commit; no new learner reasoning assessed.

### Violet navigation curtain (2026-12-08)
- User chose violet curtain from three proposed transition styles, explicitly only between pages, never first load. Header stays steady above curtain. Added usePageCurtain using Nuxt out-in transition hooks and native Web Animations: 300ms cover, swap while covered, 380ms reveal. Reduced-motion skips animation; cancellation/unmount release lifecycle and clear overlay.
- Curtain appearance remains Tailwind utilities in app.vue, with existing violet tokens. Home now has one lean root wrapper so Vue can transition its multi-section content. No added dependency or selector stylesheet.
- Checks: typecheck/lint/build and seven tests passed. Browser confirmed initially hidden curtain, full viewport cover (x=0), hidden/unblocked finish, Home badge remount, mobile reduced-motion no animation/no overflow and clean console. No deployment/commit; user selected visual direction, no learner understanding inferred.

### Soft lift and fade replaces curtain (2026-12-08)
- User disliked the curtain and requested option 1 instead. Removed curtain overlay and usePageCurtain entirely. app.vue now uses native Vue/Nuxt out-in transitions with Tailwind classes: 120ms fade out, 300ms fade in with 12px upward lift. Header/footer persist; first load does not animate. Reduced-motion removes transition and movement.
- This supersedes the violet curtain decision and its project-map implementation reference. No new dependencies, selector CSS or imperative animation helper.
- Checks: typecheck/lint/build and seven tests passed. Browser observed outgoing fade and incoming opacity/12px translate, final opacity 1 with no residual transition classes, no first-load animation, no curtain, clean console. Mobile reduced-motion returned Home with zero page animations, no overflow and badge initialized. No deployment/commit; user chose visual direction, no learner understanding inferred.

### Slower page transition (2026-12-08)
- User requested a slightly slower transition. Changed outgoing fade 120ms to 200ms and incoming fade/lift 300ms to 500ms in app.vue; movement, reduced-motion and first-load behavior retained. Supersedes earlier timing values.
- Production build and all seven tests passed. No new learner reasoning assessed.


### Header Home link (2026-12-08)
- Added Home first in desktop header. Desktop and drawer share a header-local navigation list; removed separate drawer Home to avoid duplication. Footer unchanged. Clean / route retained.
- Updated section observer for the transition wrapper and reattached it after page transitions; Home highlights in hero and section links track scrolling.
- Typecheck, production build and seven tests passed. Browser verified link order, Home active at top, one drawer Home and no desktop overflow. No learner understanding inferred.


### Explicit 16px base (2026-12-08)
- User requested 16px base font size. Added Tailwind text-[16px] to HTML attributes in app.vue and standalone error.vue; body text-base remains 1rem. Component typography sizes remain explicit utilities.
- Production build and seven tests passed; browser computed root and body at 16px. No learner understanding inferred.


### Typography hierarchy and spacing scale (2026-12-08)
- User supplied hierarchy/grouping rules and explicitly chose to keep the oversized hero. Applied four supporting type levels: 12px labels/metadata, 16px body/controls, 24px card headings/tagline and 36px section headings/statistics. Section headings become 24px below 375px to avoid excessive wrapping. Responsive hero remains larger; badge artwork unchanged.
- Consolidated content padding/gaps/margins onto 6/12/24/48px, 96px desktop section separation and 48px mobile. Related text uses closer intervals than separate groups; removed redundant responsive declarations. Updated tokens, templates, README and repository rules. Semantic hooks, utility overrides, 8px corners, user-hidden details and label retained.
- Checks: typecheck/lint passed; final production generation and seven tests passed. Browser checked 1440/768/390/320 widths: no page overflow or clipped cards/actions, correct computed type levels. Narrow section heading verified 24px/body16; desktop About96px section padding/48px column gap. Desktop/mobile About screenshots inspected, clean console, all cards8px. No deployment/commit; user chose hero exception, no new learner understanding inferred.

### Tighter hero text grouping (2026-12-08)
- User requested closer gaps between the screenshot's eyebrow/headline/tagline. Reduced eyebrow and heading bottom margins from 24px to12px using mb-3; typography and other spacing unchanged. Production build passed.


### Solid hero accent (2026-12-08)
- User requested Better text use one color. Replaced gradient/background clipping with text-text-indigo (#626ae4), retaining semantic hook and layout. Production build passed.


### Magenta hero accent (2026-12-08)
- User requested a more magenta Better. Changed text-text-indigo to text-pink, the existing #ff5ec4 accent. Supersedes solid violet. Production build passed.


### Portfolio card tilt and light (2026-12-08)
- User requested replacing image zoom with slight whole-card tilt, bottom-right radial reflected light and subtle drop shadow. ProjectCard owns Tailwind perspective rotations (1.5deg hover/focus-within,1deg active), 300ms easing, soft baseline shadow/deeper interactive shadow and pointer-transparent clipped radial light pseudo-layer. Removed image scale; existing image keyboard opacity retained.
- Applies to shared homepage/dedicated Portfolio cards. Keeps 8px corners, semantic hooks and independent links. Reduced-motion disables tilt/transitions; no packages or selector CSS.
- Checks: production generation and seven tests passed. Browser focus interaction changed card transform/light/shadow while image transform stayed none; gradient anchored100%100%. Mobile reduced-motion transform none/no page overflow; clean console. No deployment/commit or new learner understanding inferred.

### Remove X profile site-wide (2026-12-08)
- User requested removing X/Twitter link from site. Removed shared social link, Person schema sameAs X URL and twitterSite account attribution. Generic social-preview card metadata remains. Supersedes earlier website-X-retained preference; badge already had no X.
- Production build and seven tests passed; generated HTML has zero X/Twitter profile URL or twitter:site references.


### Codester social profile (2026-12-08)
- Added Codester https://www.codester.com/artjazmines to shared social links and Person sameAs metadata at user request, reusing existing verified portfolio URL. GitHub/LinkedIn retained, X remains removed. Production build and seven tests passed.


### Consolidated design specification (2026-12-08)
- User requested updating DESIGN.MD with all decisions. Replaced the original beehiiv component/reference catalog with the portfolio's current design system: palette/materials, solid magenta Better, type/spacing hierarchy and hero exception, clean routes, sticky header/drawer/footer, badge behavior/artwork, verified stats, per-section textures/motion, card tilt/light/shadow, contact privacy/social profiles, page transitions, accessibility and utility-only ownership.
- Added an explicit superseded-decisions table so original 6px corners, strong outlines, gradient headline, image zoom, curtain, exposed email/X and single-file architecture cannot override later choices. Preserved beehiiv source attribution; cross-checked actual tokens/components/content and corrected project spelling to LAPR+.
- Documentation-only change: checked source correspondence, links/paths and UTF-8 text; no application code changed or new build needed. DESIGN.MD is the current visual specification; previous reference-only descriptions are superseded. No new learner understanding assessed.

### Release preparation (2026-12-08)
- User authorized staging, committing, pushing master to artvader/artjazmines and publishing to existing Cloudflare Pages artjazmines. Remote master matched local before commit. Final typecheck/lint/generate and seven tests passed. Staged active migration, assets, legacy archives, DESIGN.MD and graph reports; generated graph caches/backups remain local. Local env/Wrangler state ignored. Deployment target .output/public; Cloudflare OAuth has Pages write access.

