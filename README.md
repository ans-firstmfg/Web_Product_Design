# Veluee — a portfolio with feeling

A complete Next.js App Router portfolio built with TypeScript, Tailwind CSS 4, Framer Motion, and a centralized design system. The visual identity pairs warm paper, vermilion, oversized grotesk type, and editorial serif accents. Custom SVG and CSS project mockups remain crisp at every size.

## Local development

```sh
npm install
npm run dev
```

Open the URL printed by Next.js. Use `npm run build` for the production build. This project uses `output: "export"`; deploy the generated `out/` directory on any static host. `next start` does not serve static exports. The Sites manifest in `.openai/hosting.json` points at `out`.

The shared header sticks to the top, hides when scrolling down, and returns when scrolling up. It stays visible near the top of the page and for keyboard navigation. `src/hooks/use-scroll-header.ts` handles direction thresholds, passive scroll events, and cleanup; its measured height sets the anchor-scroll offset. Reduced-motion preferences disable the slide transition.

## Editing the portfolio

Homepage headings, captions, and shared interface labels live in `src/data/copy.ts`.

| File                              | Purpose                                                                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/data/portfolio.ts`           | Identity, contact details, navigation, social URLs, project content, services, experience, testimonials, playground labels, and section switches |
| `src/config/theme.ts`             | Light/dark color palettes, fonts, container widths, section spacing, corner radii, transitions, and Framer Motion settings                       |
| `src/app/globals.css`             | Central spacing/type scales, artwork palettes, component styles, and intrinsic layout rules                                                      |
| `src/components/visuals.tsx`      | Original SVG flower and the four art-directed project mockups                                                                                    |
| `src/components/interactions.tsx` | Gallery filters, saved theme preference, scroll reveals, interactive experiments, email copying, and contact form                                |
| `src/components/sections.tsx`     | Shared section headings, footer, structured data                                                                                                 |
| `src/app/work/[slug]/page.tsx`    | Shared project case-study template and project metadata                                                                                          |

The projects, portrait, experience, social profile destinations, and testimonials are **sample content**. Replace them with your own before a public launch. Social URLs currently lead to each platform’s home page. Testimonials and concepts are visibly identified as illustrative on the site.

### Projects

Edit or add entries in `projects`. Each entry needs a unique URL-safe `slug`, title, subtitle, category, tags, year, visual variant, description, challenge, approach, outcome, and deliverables. Build again after adding a project: `generateStaticParams` creates a page for every entry. The gallery and “next project” links update automatically. Categories match the `filters` list.

The four mockups are reusable SVG/CSS artwork, not functioning applications inside the portfolio. Replace `ProjectVisual` with your actual screenshots when ready. Add local assets under `public/images/` and reference them as `/images/your-image.webp` with descriptive alt text and explicit dimensions. For local assets, generate appropriately sized WebP/AVIF files before deployment; the static host has no Next.js image server. Remote sample photos use Unsplash’s image transformation service via `src/lib/image-loader.ts`, including responsive widths, automatic format selection, and lazy loading. Keep the photo URLs in the relevant content entry when replacing them.

### Free shadcn/ui components and animated roles

The project includes the free, MIT-licensed shadcn/ui Button, Switch, Input, Textarea, and Badge components in `src/components/ui/`, plus `components.json` and `cn` in `src/lib/utils.ts`. Source was obtained from the official `new-york` registry; its license is preserved in `src/components/ui/LICENSE.md`. The Motion control uses Switch, the contact form uses Button/Input/Textarea, and project tags use Badge. Tailwind semantic colors are mapped to the existing design tokens in `globals.css`, and dark variants follow `data-theme`. No shadcn.io Pro plan or paid components are used. Future free components can be added with `npx shadcn@latest add <component>`; review any generated global styles before adopting them.

Edit the five rotating hero roles in `copy.hero.roles` within `src/data/copy.ts`. Each role has an accessible label, display lines, and a `standard`, `wide`, or `single` layout. The first title uses the conventional job-title spelling **Principal Software Engineer**. The text is rendered as accessible HTML over the Bubbles canvas, so it remains sharp on all screens and available to search engines and screen readers. `src/components/animated-hero-roles.tsx` uses the existing Framer Motion dependency for an original blur/slide transition; the heading reserves a constant height, preventing layout shifts. Change timing, travel, blur, and easing in `theme.roleMotion`; size variants use `hero-role-` design tokens. The Motion switch pauses both the text and bubbles. Role cycling also pauses when offscreen, in background tabs, or when reduced motion is preferred. The screen-reader label lists all roles once rather than announcing each animation.

### Branding and themes

The hero uses oversized, staggered role typography inspired by the supplied Vandana Rajesh reference. Edit the roles and labels in `copy.hero`. Its background is an original, free canvas implementation in `src/components/ui/bubbles.tsx`, with rising iridescent rings, gentle mouse repulsion, and click-to-pop behavior. This is not the paid shadcn.io Pro component. Its public `Bubbles` API accepts `className`, `clearing`, `lineWidth`, `size`, `paused`, and optional content. The requested settings are `clearing: 1`, `lineWidth: 0.5`, and `size: 29`, centralized in `theme.bubbles`. A center clearing keeps the headline area quiet; an SVG fallback draws without JavaScript. Motion pauses offscreen, in background tabs, and for reduced-motion preferences; the navbar Motion switch controls both the text and background. Rise speed, density, wobble, and the pixel-ratio cap are in `theme.bubbles`; the HEX film colors and opacity are the `bubbles-` tokens in `theme.tokens`. Mouse interaction ignores links and controls, and touch scrolling is preserved. The header’s measured height keeps the opening composition within the viewport when navigation wraps. Use the dev server’s printed `localhost` URL for interactive previews; Next.js may block development resources accessed through another origin.

The navbar, principles strip, service rows, and contact section share the original vector ribbon through `src/components/ribbon-loop.tsx`. Choose its `nav`, `divider`, `service`, or `contact` variant to match the placement. Geometry is defined once in `src/components/ribbon-definitions.tsx` and mounted in the root layout, keeping repeated icons lightweight. Its color follows the accent token; highlight, shadow, placement widths, resting angle, hover angle, lift, and duration are editable in `theme.tokens` using the `ribbon-` keys. Pointer hover and navbar/contact keyboard focus add a gentle tilt and lift. Reduced-motion preferences disable this movement.

Change `theme.light` / `theme.dark` for semantic colors. `theme.tokens` controls font stacks, maximum content width, outer padding, section spacing, radii, transitions, and easing. These values are converted to CSS custom properties once in the root layout. Change the shared scales and artwork colors in the `:root` block of `globals.css` for finer control. The dark theme is saved in the visitor’s local storage. Local system font stacks avoid font downloads and rendering shifts.

Responsive layout uses `clamp`, `min`, Grid `auto-fit`/`minmax`, wrapping Flexbox, and component container queries. The only traditional media query respects reduced-motion preferences. Change the shared tokens instead of adding viewport breakpoints.

### Sections and navigation

Set a field in `sections` to `false` to hide its section. Keep `site.navigation` aligned with enabled sections. The homepage is assembled from reusable components; editorial heading copy is in `src/data/copy.ts`, while portfolio records are in `src/data/portfolio.ts`. Keep those compositions short when changing headings so that fluid type retains its intended rhythm.

### Contact

Set `site.email` to your working address. The accessible contact form validates name, email, and message, then opens the visitor’s email client with an encoded draft. **It does not send or store messages.** The visitor reviews and sends the draft from their email app. The site clearly explains this behavior. Connect a form service or server endpoint if you need delivery without an installed email client; keep success states tied to confirmed delivery.

### SEO and domain

`site.domain` is `https://veluee.com`. The root layout defines title templates, description, canonical URL, Open Graph, Twitter cards, and the icon. Each project supplies unique metadata and CreativeWork JSON-LD. The home page includes Person and WebSite JSON-LD. `sitemap.ts` and `robots.ts` generate production URLs from the same content.

Edit `public/og-source.svg` and regenerate the social card with:

```sh
node -e "require('sharp')('public/og-source.svg').png().toFile('public/og-image.png')"
```

The production domain in SEO metadata does not connect DNS. Attach `veluee.com` to your chosen hosting provider and set its returned DNS records before the public launch. The initial Sites deployment is an owner-private preview on a `chatgpt.site` address. Public access and custom-domain DNS are separate hosting settings.

## Accessibility and verification

Semantic landmarks and headings, a skip link, visible keyboard focus, associated form labels, project-filter pressed states, sufficient touch targets, and reduced-motion support are included. Project content remains readable without animations. Images reserve space to avoid layout shifts. Verify the real replacement content on narrow screens, with a keyboard, and in both themes before launch.

The production build performs TypeScript checks and prerenders the home page, four case studies, sitemap, robots, and 404 page. Run `npm run typecheck` for an independent TypeScript pass. Browser checks cover the gallery filter, case-study navigation, theme toggle, playground controls, form expansion, and mobile layout. Actual email delivery requires sending the draft from a configured email client.
