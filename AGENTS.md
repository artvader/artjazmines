## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).

## frontend preferences

- Use Lekton only for decorative flavor text (such as system readouts, section eyebrows, atmospheric labels, service deliverable labels, and service workflow labels like Audit / Wire / Compose / Ship). Use Koulen for display headings and Lato for body copy, project titles, navigation, controls, links, captions, and other functional text.
- Avoid absolute positioning for UI elements unless it is truly necessary. Prefer flexbox or grid alignment first; use absolute positioning only when normal layout cannot achieve the effect cleanly.
- Keep component structure lean. Minimize nested elements when designing or refactoring UI.
- Prefer native Tailwind scale utilities over arbitrary values when practical, such as `text-sm` instead of `text-[length:14px]`, while preserving intentional custom values only when the design requires them.

- Active Vue app styling belongs in Tailwind utility classes in the owning component. Retain unique semantic class names as hooks, but do not target them in external/scoped CSS or use important utility modifiers to fight defaults.
- Shared CSS is limited to design tokens, font-face declarations and animation keyframes. Runtime values (badge dimensions, particle positions/timing) may use CSS variables consumed by utilities. Shared components must merge caller utility classes with defaults so caller choices win without `!`. Keep these rules scoped to the active app; legacy archives are not styling sources.
# Typography and grouping

- Keep the large responsive hero headline. Supporting typography uses 12px labels, 16px body/controls, 24px card headings and 36px section headings/statistics; section headings may use 24px on narrow screens. Reinforce hierarchy with weight/color rather than nearby sizes.
- Content spacing follows 6/12/24/48px, with 96px between desktop sections and 48px on mobile. Use equal spacing within related groups and greater spacing between groups. Preserve independent badge geometry and accessible control hit targets.
