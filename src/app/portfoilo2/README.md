# Selected reference sections

These reference sections appear on the main landing page at **/** and are also available at **/portfolio2/** and the originally requested **/portfoilo2/** spelling. The homepage includes them immediately below its existing hero and keeps its other sections.

Only the selected reference sections remain, in this order:

1. “Creative Intelligence” floating collage.
2. Introductory statement and globe, followed by the intelligent-foundation panel.
3. “Built for every team” tabs and four artwork cards.

The “Bring every team into focus” hero and photograph, logo strip, Studio generation section, testimonial, Latest Updates, and black closing CTA are removed, along with their unused copy, components, styles, and image assets. The foundation defaults to Contextual Intelligence to match the selected screenshot.

The page retains its reference copy and local WebP artwork. Text, controls, tabs, dialogs, and feature selection are real HTML/React. These are demonstration interactions: auto-sync is a local state, file and card buttons open sample previews, and no AI or external cloud service is contacted.

The shared composition lives in `page-content.tsx`. The standalone routes use a main landmark and the collage title as their h1. The homepage's embedded version uses a div and an h2 collage title, avoiding a nested main landmark or extra h1. Standalone header/background rules exclude the embedded version, so the original homepage navigation and theme continue working.

The added sections follow the existing site theme. Backgrounds, text, borders, raised cards, dialogs, feature panels, and tabs use the shared theme variables, including `surfaceRaised` from `src/config/theme.ts`. The navbar's existing light/dark toggle applies to both the original and added content. Photographs and artwork keep their original colors.

## Layout widths

The layout is fluid with a **1440px maximum reference frame**, centralized in `--frame-width`. The source image's geometry is scaled uniformly with `min(100vw, var(--frame-width)) / 1280`: the denominator is the original artwork's coordinate basis, while 1440px is the rendered frame cap.

| Area                   | At 1440px and wider                  |
| ---------------------- | ------------------------------------ |
| Section frame          | Maximum 1440px, centered             |
| Padded section content | 1350px, with 45px left/right gutters |
| Creative collage       | 1440px                               |
| Introductory text      | Maximum 1080px                       |
| Foundation columns     | 618.75px each, with a 112.5px gap    |
| Team cards             | 657px each, with a 36px gap          |

From 681px to 1439px, these values scale with the viewport. At **680px and below**, side gutters become 20px, foundation/team grids become one column, and the collage uses its mobile arrangement.

The original portfolio sections keep their existing layout rules. The reference sample names, comments, and product claims remain illustrative content from the supplied design.

Run `npm run dev` and use `/portfolio2/` for manual review. `npm run typecheck` and `npm run build` verify the application and its static routes.
