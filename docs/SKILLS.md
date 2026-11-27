# Skills Constellation Refactor Plan

## Goal and repository fit

Replace the current `SKILLS.md` list with an interactive constellation experience inspired directly by the supplied Skyrim skill-menu reference. Preserve all 31 existing skill names and existing project claims. The repository uses Next.js 15 App Router, React 19, Tailwind CSS 4, and TypeScript. Skills, projects, and experience live in versioned files under `src/content`; no authenticated CMS/admin exists. README documents Vercel and self-hosted deployment. Use a validated, version-controlled content file as source of truth; editing and publishing means changing content, previewing, committing, and deploying. Do not add a database, public admin, or browser-only persistence.

## Visual direction

Use the supplied Skyrim skills menu as inspiration for a continuous group-to-group constellation journey, while retaining the portfolio's brutalist identity: white grid paper background, framed `SKILLS.md` title, central active constellation with previous/next constellations visible beside it. Do not add sky/background imagery or decorative stars. Render skill nodes as prominent group-accent squares with black borders and subtle offset shadows; render clean, thin black lines behind nodes and labels. Keep portfolio Archivo Black, Geist, Geist Mono typography and evidence panels in the same paper/ink style. Each group gets configurable accent and intentional silhouette. Lines express visual grouping only, never prerequisites unless data explicitly says so. No technology icons in graph nodes.

Design brief:

- Purpose: Show skills through navigable, project-backed constellations.
- Audience: Portfolio visitors using desktop, mobile, keyboard, or assistive technology.
- Tone: Atmospheric game-menu observatory grounded in the existing portfolio identity.
- Reference: Supplied Skyrim skill screen, interpreted as an original portfolio interface.
- Palette: Existing white/grid paper and black ink, with configured group accent squares.
- Type: Existing Archivo Black display face with Geist and Geist Mono for readable interface text.
- Memorable: A selected constellation built from 22–28px colored square nodes and refined black edges, with group title emphasized beneath every visible constellation.
- Restraint: No atmospheric backgrounds, decorative stars, unsupported claims, proficiency levels, or prerequisite-looking edges.

Use existing paper, grid, ink, fonts, and accent variables. Use low-complexity CSS/SVG; no new animation library. Existing repo has no GSAP or Motion dependency, so use restrained CSS transitions for ordinary state changes.

## Content and workflow

- Replace the current category-only model with canonical, typed TypeScript content for groups, skill nodes, connections, and evidence. Keep stable IDs separate from editable labels and slugs. Store node coordinates normalized within each group’s own `viewBox`; group layout, silhouette, accent, visibility, and order are data.
- Seed five groups in the existing order: Languages; ML & Computer Vision; AI & LLM Systems; Backend & Infrastructure; MLOps & Observability. Preserve every skill label, allow duplicate labels, and use unique IDs/slugs within their scopes.
- Reuse project records by slug where they support a contribution; allow project title when no project record exists. Include evidence only when `src/content/projects.ts` or `src/content/experience.ts` supports it. Leave unsupported skill description/evidence explicitly incomplete for owner review and show “Project evidence pending” in its panel. Never invent outcomes or skill ratings.
- Add whole-dataset validation and a `skills:check` command with field-level paths. Validate unique IDs/slugs, coordinate bounds, colours, links, project references, visibility, no dangling/self/duplicate edges. Isolated stars remain valid; adding a node requires coordinates and may have zero or more connections.
- Repository edits provide create, edit, reorder, hide, and delete for groups/nodes; connection CRUD; evidence CRUD and ordering. Document deletion review: report affected nodes, edges, and evidence, then confirm cascade removal before editing canonical content. Local preview is draft only; deployment publishes changes. Skip visual drag editor for first version; numeric coordinates in JSON remain authoritative.

## Public experience and behavior

- Render `SkillsSection` as a data-driven SVG constellation scene using responsive `viewBox`, content-derived nodes/edges, and no decorative starfield. Use five distinct data-configured silhouettes. Show active group at about 55–60% viewport width, with previous/next groups simultaneously visible at reduced scale and opacity.
- Desktop: three constellation slides in a continuously looping carousel, each title and concise description directly under its graph, plus previous/next and pause/play controls and a configurable 7–10s autoplay interval and transition duration. Wrap from last to first through matching neighboring slides so forward travel never visibly jumps back across the set. Keep labels 17–19px at active size, with content-configured offsets/anchors and a safe gap around each node, and readable evidence while graph remains visible. Use generous invisible hit areas, contextual hover/focus/selected states, and an obvious focus ring.
- Mobile: preserve normal page scrolling, keep a legible constellation and bottom sheet for evidence, and provide an accessible text list when graph layout is cramped. Sheet close/Escape returns focus to selected star; use modal focus management only if sheet blocks background interaction.
- Make active group, selected node, and panel state shareable in URL query parameters keyed by stable slugs. Ordinary selection must not reload page; browser back/forward restores selections. Unknown/hidden slugs fall back to first visible group and no node panel. Group change closes previous panel.
- Provide a semantic HTML list of all visible groups, skills, and evidence so content is readable without animation and remains available without client-side interaction. Hide decorative stars/lines from assistive technology.
- Keep initial render useful before effects load. Pause any atmospheric motion offscreen; honor reduced motion with immediate/restrained transitions. Avoid continuous React updates, heavy SVG filters, and WebGL.

## Implementation sequence and verification

Progress is tracked here as implementation advances.

- [x] Create refactor branch (`refactor-skills`; `refactor/skills` blocked by existing local `refactor` branch).
- [x] Define typed content model and seed all five groups and 31 skills; attach repo-supported evidence.
- [x] Build data-driven SVG renderer, group navigation, star selection, evidence panel, neighboring silhouettes, and URL state.
- [x] Add mobile evidence sheet styling, readable skill list, visible focus styles, and reduced-motion handling.
- [x] Add `skills:check` command and validate seeded dataset against project references.
- [x] Document repository-managed create/edit/reorder/hide/delete workflow and dependent-record review.
- [x] Hydrate URL selection after mount to keep server render and first paint consistent.
- [x] Run content validation and production build after navigation/accessibility refinements.
- [ ] Complete browser review at desktop and mobile sizes when a browser runtime is available. Current environment has no X server/Chromium; DevTools startup and Firefox screenshot attempt both failed.
- [x] Commit workflow and navigation refinements as a second implementation milestone.
- [x] Restyle skill section to the portfolio grid-paper identity; remove atmospheric background, decorative stars, and list disclosure.
- [x] Replace node stars/icons with bordered square nodes and refined black edges; replace disconnected lower group rail with a three-constellation carousel.
- [x] Match page title to the other sections with existing `SelectionFrame` treatment.
- [x] Rebuild after visual direction correction.
- [x] Add smooth continuous navigation, configurable autoplay/pause, visible neighbors, a three-title caption rail, configurable label placements with node clearance, and contextual highlights.
- [x] Add seamless forward/back looping with duplicate edge slides and invisible post-transition snaps; preserve continuous direction through last-to-first navigation.
- [x] Highlight each group title with a pastel accent background and readable ink text; support left/right arrow navigation whenever the Skills section is visible, without requiring focus on a control.
- [x] Prevent expired autoplay timers from overwriting the next interval during effect cleanup; verify steady timing, visible graph, and seamless autoplay wrap in Brave.
- [x] Pause autoplay while the document is hidden; restore the active graph from its canonical slide on tab return.
- [x] Align Skills and Projects headings to section gutters and space them below the persistent hamburger control.
- [x] Verify hidden-tab pause/resume for one autoplay interval and confirm both mobile headings clear the hamburger in Brave.
- [x] Verify three-group visibility, node/label dimensions, navigation, and overflow at 1440px, 1920px, tablet, and mobile widths in Brave; refine stage placement to use the viewport better.
- [x] Run `npm run skills:check`, TypeScript check, and production build after carousel changes.

Browser review used the installed Brave executable through browser automation. Chrome DevTools MCP could not launch its default browser because this environment has no X server, and the CUA browser inventory did not expose Brave.

Implementation details:

1. Typed canonical content currently lives in `src/content/skills.ts`; it seeds stable groups, nodes, connections, normalized positions, and evidence references.
2. `SkillsSection` renders each group from data and keeps SVG controls and text-list alternatives available to visitors.
3. Each group has configurable accent/layout silhouette and node positions; evidence with no supported record displays pending state. Navigation is a three-group carousel; skills use square nodes, readable configurable labels, and black edges on the existing grid background.
4. `npm run skills:check` validates IDs, slugs, positions, colours, references, and connections. Repository content remains source of truth; browser has no publishing editor or durable draft state.

Content editing workflow: edit `src/content/skills.ts`; keep IDs stable when labels or titles change, and use `order`/`visible` fields for navigation and publication. Before deleting a node, inspect its connections and evidence and remove those dependent records together. Before deleting a group, inspect its nodes and their connections/evidence, then remove the full affected set. Run `npm run skills:check`, preview locally, commit content changes, and deploy to publish. Browser state is preview/navigation only and never persists content edits.

Verify validator failures; five groups and all 31 skills; evidence and incomplete states; URL/history and hidden/unknown slugs; keyboard, focus return, Escape, touch targets, 200% zoom, long names, reduced motion, and offscreen pause; desktop and 390px rendering; production build and deployment preview. Confirm content changes persist after refresh and deployment.

Acceptance: visitors can navigate every group, select each published skill, and inspect real evidence or an explicit pending state on mobile and by keyboard. Owner can update, hide, reorder, and remove groups/nodes and edit connections/evidence/positions through versioned content without changing renderer logic. Invalid data cannot break public rendering.

## Assumptions

- Owner selected a separate refactor branch; repository-managed editing is the chosen workflow and no live browser editor is required.
- Unsupported evidence remains visible as explicitly incomplete until owner supplies substantiation.
- The existing branch `refactor` prevents Git from creating nested branch name `refactor/skills`; use `refactor-skills` for this refactor.
- No commit is made for this plan document.
