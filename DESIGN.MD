# Art Jazmines Portfolio — Design System

Updated: 2026-12-08

This document records the current portfolio decisions. The original visual reference was [beehiiv](https://www.beehiiv.com/); its dark violet surfaces and treatment of background color informed this site. This is now the portfolio's own design system, not a specification for reproducing beehiiv. Later explicit user instructions take precedence.

## Direction and identity

Create a modern, premium creative-developer portfolio: a dramatic textured hero, an interactive physical badge, restrained violet surfaces, and purposeful motion throughout the page. Maintain visual interest below the hero through material textures, project imagery, ambient embers, and flowing waves.

- Name: Art Jazmines. Role: Creative Developer.
- Hero headline: **Let's Build Apps Better.**, with the deliberate three-line arrangement.
- Supporting statement: **Design intuition. Developer precision.**
- Eyebrow: Creative developer · Visual designer.
- Use the official fire-A wordmark in the header and footer (`public/assets/images/logo.svg`).
- On the badge, use only the standalone fire A; do not repeat the full wordmark above the person's name.

## Colors and surfaces

The page uses a dark violet studio palette. The orange badge is a deliberate, separate brand accent.

| Role | Color / treatment |
| --- | --- |
| Canvas | `#060419`, with layered violet/indigo radial glows and a subtle dark linear gradient |
| Card base | `#0d0b28`; deeper regions `#09071c`, glow regions `#141335` |
| Raised surface | `#141230` |
| Hover surface | `#1b0e27` |
| Body text | `#c4c2d6` |
| Muted text | `#b8b8c8` |
| Heading text | `rgb(247 245 255 / 0.8)` |
| Supporting accent | `#acb0e3` |
| Indigo | `#2f39ba` |
| Secondary indigo | `#626ae4` |
| Magenta | `#ff5ec4` |
| Orchid | `#f092dd` |
| Soft pink | `#ffc8eb` |
| Badge orange | `#ff9200`, supported by greys and whites |
| Card edge | White at **2.5% opacity**, 1px |

**“Better.” is solid magenta `#ff5ec4`.** Do not restore its earlier gradient or solid violet treatment.

Cards should have depth through their background colors: dark upper areas with localized violet/plum blooms toward the lower corners. Vary the bloom hues subtly between cards while retaining the same material language. Do not substitute flat, uniform dark rectangles or prominent borders. The layered card gradient uses per-card bloom variables; see `tokens.css` for exact values.

Keep divider lines scarce. Prefer spacing, typography and color for hierarchy. All surface cards, inputs, rectangular controls and project-preview inset corners use **8px / 0.5rem rounding**. Circular particles and the circular back-to-top button are shape exceptions.

## Typography hierarchy

The HTML root is explicitly **16px**; body text is **16px / 1rem**. Use four supporting levels, with the oversized hero as the intentional exception.

| Level | Size | Use |
| --- | --- | --- |
| Small | 12px | Eyebrows, section labels, project categories, metadata, skill chips, footer copy |
| Body | 16px | Paragraphs, navigation, controls, contact fields, functional links |
| Heading | 24px | Service/project titles, hero tagline; section headings on the narrowest screens |
| Display | 36px | Section headings and statistic values |
| Hero exception | Large responsive display, approximately 52–72px in current common viewports | Main Home headline only |

- Keep primary headings at least **1.5 times** body size. Section headings reduce to 24px below 375px to prevent excessive wrapping.
- Avoid nearby competing sizes such as 14/15/16px body variants or 20/22/24px title variants.
- Use weight and color to reinforce hierarchy instead of introducing extra sizes.
- **Clash Grotesk:** bold hero display and statistic values, normal tracking.
- **Satoshi:** body, navigation, controls, links, card titles and section headings. Body tracking is approximately `0.045em`; functional controls use tighter/normal tracking where specified.
- Body paragraphs generally use line height around 1.5–1.56; card headings around 1.33; section headings around 1.16–1.2; hero around 1.02.
- Badge artwork retains its own established fonts: Koulen for display/name, Lato for functional text, Lekton for decorative flavor. This does not change the page's Clash Grotesk/Satoshi system.

## Spacing and grouping

Use **6 / 12 / 24 / 48px** for content spacing: native Tailwind `1.5 / 3 / 6 / 12` utilities. Keep equal spacing between related items; use approximately double the space between distinct groups.

- Major section separation: **96px desktop**, **48px mobile**.
- Card grids: generally **24px** gaps.
- Card content padding: **24px**; larger About/Contact layouts may use **48px desktop** and 24px on smaller screens.
- Related title/text blocks: generally **12px**; separate content groups 24px or 48px.
- Hero eyebrow → headline → tagline: **12px gaps**. Keep this tighter grouping rather than restoring 24px margins.
- Page max-width: **1200px**, centered. Outer gutters are 48px at large widths and 24px on smaller widths.
- Fixed badge/canvas geometry, image crops, subtle optical adjustments and accessible hit targets have independent sizing needs; do not force them onto the content-gap scale.

## Page structure and routing

Use a fully scrollable Home plus genuine dedicated pages containing useful search-visible content:

| Route | Content |
| --- | --- |
| `/` | Hero, statistics, About Me, Services, Portfolio, Contact |
| `/about` | About and experience/skills content |
| `/services` | Services |
| `/portfolio` | Complete project cards |
| `/contact` | Contact form and social profiles |

Use clean paths with **no hash routing or fragment navigation**. Header, footer, hero actions and badge Contact link use these routes. Do not reduce the homepage to a hero-only landing page.

Prerender actual HTML with unique page titles, descriptions, canonical URLs, social previews, one h1 per page, Person/page structured data, sitemap and robots. Error/fallback pages are noindex. The canonical domain defaults to `https://artjazmines.pages.dev`.

## Header, drawer and footer

- Sticky header with the official logo and navigation ordered **Home, About me, Services, Portfolio, Contact**.
- Semi-transparent tinted backdrop with blur that weakens toward the bottom; preserve the current masked backdrop treatment.
- Active navigation uses color/fill, with section tracking on the scrolling homepage.
- Mobile navigation is a **side drawer with scrim**, not a dropdown panel.
- Hamburger and close controls are plain icons with **no background, border, outline or ring in any state**. Keyboard focus changes icon color.
- Drawer supports Escape, scrim dismissal, contained keyboard focus, body scroll lock and focus restoration.
- Keep **Design intuition. / Developer precision.** pinned toward the drawer bottom through flex layout, with a 24px inset. Short viewports may scroll.
- Footer has the official logo and small tagline stacked and left-aligned, copyright, and Home first in its navigation.
- Back to top is an accessible **48px circular FAB with only an up icon**; it appears after 400px scrolling, hides while the drawer is open, returns to the top and focuses main content without changing the URL.
- Do not bring back the old bottom hint/control strip: “Drag to swing · Click to flip”, “Flip badge”, “Contact” and “Reset”. Badge keyboard controls remain available.

## Hero and badge

Hero copy sits left and the enlarged badge right on medium-to-large screens. On narrow screens, stack the **badge above the hero copy**. The dramatic material texture extends to the browser edges, rather than stopping at the inner content container.

Preserve the interactive 3D lanyard badge as the signature visual:

- Flexible multi-segment fabric strap, metallic swivel/clip and rounded plastic card, with realistic gravity, tension, damping and twist.
- Drag from the exact click/touch point and fling to swing. Click/tap flips 180 degrees. Enter/Space flips; Escape resets.
- Fine-pointer hover softly grabs at the hit point and releases after **80px accumulated cursor travel**; rearm after leaving the badge. Explicit dragging takes over. Disable hover tether for touch/coarse pointers and reduced motion.
- Use the supplied real portrait with a chest-up composition; avoid an awkward shoulder crop.
- Front: orange/grey/white identity, standalone fire A, portrait, Art Jazmines, Creative Developer, subtle foil/barcode details.
- Back: short bio and **Contact, GitHub, LinkedIn** links. Contact opens `/contact`. No exposed email, X/Twitter or extra on-badge social rows.
- Keep card reflections toned down and the clip visibly metallic.
- Keep the badge's anchor/layout stage separate from the viewport-wide render canvas so swings are not cropped at the hero column edges. Preserve overscan, view offset and exact hit testing. Empty canvas space must allow underlying scrolling/clicking.
- Pause simulation when appropriate offscreen/hidden and dispose rendering resources/listeners on unmount.

Badge bio: “I build clear, responsive digital experiences.” / “Where visual design meets frontend engineering.”

## Buttons and links

Use the current dimensional indigo primary action with a restrained vertical gradient and soft lower shadow. The secondary hero action uses a dark plum gradient. Both use 16px bold Satoshi, 8px corners and approximately 48px minimum height, with 24px horizontal padding where space permits. Hover can lift slightly; active press settles back. Reduced motion removes movement. Keep the contact submit button in the shared primary-action system.

Project actions use a quiet orchid-tinted surface and pink text. Social/footer links remain simple text with color feedback. Do not reintroduce the reference site's white signup buttons, strongly outlined ghost buttons, boxed mobile menu button or diagonal external-link arrows.

## Section treatments and content

### Statistics and About

Use verified career facts, not invented achievement counters:

- **20+ years** in frontend and UI development, as corrected by Art.
- **12 web technologies and tools:** HTML, CSS, SCSS, JavaScript, Vue, Angular, React, Tailwind CSS, Bootstrap, WordPress, PHP and Storybook. Do not label all twelve as frameworks.
- **14 years** in enterprise UI engineering at Xuenn. Do not imply all fourteen years were spent at the final senior title.

Statistic detail lines remain hidden per the current user edit. Figma and design systems may appear in the About inventory without inflating the twelve-item count. About combines a material-textured surface, clear biography and skill chips. Preserve a short authored bio rather than placeholder copy.

### Services

Use a digital-fire image in the section background and restrained material textures within the four service cards: web design/development, branding/visual identity, print/editorial design and interactive prototyping.

Add larger **4px/6px glowing embers** drifting upward with independent winding horizontal sway. Current density is 18 desktop / 12 mobile. Keep this atmospheric, behind the content and pointer-transparent. Pause when offscreen or the document is hidden; reduced motion hides the particles.

### Portfolio

Present every project as a complete card with category, title, description, tools, action and real preview. Maintain varied card spans and a full-width feature card, stacking naturally on mobile. Do not replace remaining work with a bare “More from the portfolio” list.

The shared inventory currently includes Little Zhuyin, Music Museum Group, LAPR+, Lutong Bahay, Trilite RMS, My Cineplex and Cinema. Treat `app/data/portfolio.ts` as the current content source.

**Card interaction:** gently tilt the whole card rather than zooming the screenshot.

- Hover/keyboard focus within: perspective 1200px, approximately 1.5 degrees on each tilt axis; active press approximately 1 degree.
- Soft baseline drop shadow, deepening slightly on interaction.
- Bottom-right radial reflected light: white at 14% opacity, orchid at 8% around 25%, fading to transparent by 65%. Fade the light in with the interaction.
- Transition around **300ms**, eased. The light layer is clipped to the card and cannot intercept clicks.
- Images retain their scale. Keep independent, working preview/action links and clear keyboard focus.
- Reduced motion removes tilt and animation; color/light feedback may remain.

### Contact

Keep the original sine-wave image **static**. Above it, use a separate decorative layer of **three gently flowing SVG sine waves**, centered vertically in the section. Current loops are 18/24/30 seconds with varied phases, amplitudes, color and one reversed direction. Keep the waves behind the form and pointer-transparent. Pause offscreen/hidden; reduced motion keeps them static.

Use Formspree rather than publishing the receiving email. Preserve native form submission plus enhanced sending, success/failure feedback, duplicate protection, validation, honeypot, timeout and unmount cancellation. Never expose the receiving address in markup, badge artwork or mailto links.

Website social links are **GitHub, Codester and LinkedIn**. X/Twitter has been removed from visible links, structured profile URLs and account attribution. Generic social-preview metadata can remain.

- GitHub: `https://github.com/artvader`
- Codester: `https://www.codester.com/artjazmines`
- LinkedIn: `https://www.linkedin.com/in/art-jazmines-877a574`

## Page transitions

Only animate navigation **between pages**, never the first page load. Keep header and footer steady.

Use a soft **200ms fade out**, swap the view, then a **500ms fade in with a 12px upward lift**. Nuxt/Vue out-in transition classes are owned by `app/app.vue`. Reduced motion removes the transition and movement. The violet curtain experiment was rejected and removed; do not restore it.

## Accessibility and responsive behavior

- No horizontal page overflow, including at 320px. Stack content when needed.
- Focus/active states must not introduce borders, outlines, rings or simulated border rings. Use fill, text color, brightness or another clear non-border cue.
- Preserve keyboard access, visible focus, meaningful labels, alt text, the skip-content control and route announcements.
- Honor reduced motion across page changes, badge hover and ambient effects.
- Do not introduce northeast/diagonal arrow decorations.
- Use flex/grid first. Absolute positioning is appropriate for decorative light/texture overlays and rendering layers, not ordinary content alignment.

## Implementation ownership

The active project is **Vue 3 / Nuxt 4 / Tailwind CSS 4**, statically generated. The original single-file/CDN and React versions are archived under `legacy/` and are not the active implementation.

- Element appearance, states and breakpoints belong in **Tailwind utilities in the owning Vue component**.
- Retain unique semantic classes as hooks, but do not style those hooks through external/scoped selectors.
- No important modifiers to fight hidden CSS rules. Shared components merge caller classes with defaults so ordinary caller utilities win.
- Shared CSS is limited to **tokens, font-face declarations and animation keyframes**. Runtime geometry/particle timing may use CSS variables consumed by utilities.
- `app/assets/css/tokens.css`: actual palette, type, shape, material and spacing tokens.
- `app/components/`: reusable sections, cards, navigation, controls and decorative effects.
- `app/data/portfolio.ts`: shared portfolio, service, skill/statistic and social content.
- `app/lib/badge.js`: Three.js/Cannon-es badge implementation.
- Keep component structure lean. Prefer native Tailwind scale values over arbitrary values unless the visual/physical geometry requires them.

## Superseded reference choices

These explain the original inspiration; they are **not current requirements**:

| Earlier reference or experiment | Current decision |
| --- | --- |
| beehiiv navigation, login/signup, testimonials, trust logos and chat widget | Personal portfolio navigation, real career facts, projects and contact form |
| 6px rectangular corners | 8px corners |
| Strong violet card outlines | Extra-subtle 2.5% white edges |
| Many nearby font sizes; 8px content rhythm | Four supporting levels; 6/12/24/48px content spacing |
| Gradient or violet “Better.” | Solid magenta `#ff5ec4` |
| Mostly white/outlined reference CTAs | Existing dimensional indigo primary and plum secondary actions |
| No photography/decorative imagery | Real portrait, project previews and approved dramatic material/fire/wave textures |
| Image zoom on portfolio hover | Whole-card tilt, reflected corner light and soft shadow |
| Orange/black page-wide studio direction | Dark violet page; orange retained on badge |
| Email exposed as a link | Formspree contact flow |
| X/Twitter profile | Codester alongside GitHub and LinkedIn |
| Violet curtain transition | Soft lift and fade, navigation only |
| Standalone single-file deliverable | Component-based Nuxt/Tailwind app with prerendered clean routes |
