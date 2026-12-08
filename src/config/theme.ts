// Shared by CSS variables, animation components, and both color themes.
export const theme = {
  light: {
    background: "#f8f7f4",
    surface: "#eeede8",
    foreground: "#252522",
    muted: "#696963",
    border: "#deded6",
    accent: "#ed4c2d",
    accentContrast: "#ffffff",
  },
  dark: {
    background: "#20211e",
    surface: "#2d2e29",
    foreground: "#f3f1e9",
    muted: "#b8b8ad",
    border: "#45463f",
    accent: "#ff7354",
    accentContrast: "#20211e",
  },
  tokens: {
    "font-body": "Arial, Helvetica, sans-serif",
    "font-display": "Arial, Helvetica, sans-serif",
    "font-editorial": "Georgia, 'Times New Roman', serif",
    container: "92rem",
    "page-gutter": "clamp(1.25rem, 4.8vw, 5.5rem)",
    "section-space": "clamp(4.5rem, 8vw, 9rem)",
    radius: "0.65rem",
    "card-radius": "0.45rem",
    duration: "280ms",
    ease: "cubic-bezier(.2,.7,.2,1)",
    "ribbon-highlight": "#ffd2a8",
    "ribbon-shadow": "#811c13",
    "ribbon-width": "clamp(6rem, 18vw, 16rem)",
    "ribbon-nav-width": "1.75rem",
    "ribbon-divider-width": "2rem",
    "ribbon-service-width": "2.75rem",
    "ribbon-compact-lift": "-0.12rem",
    "ribbon-duration": "800ms",
    "ribbon-rest-rotation": "-8deg",
    "ribbon-hover-rotation": "4deg",
    "ribbon-hover-lift": "-0.45rem",
    "header-height": "clamp(7rem, 14svh, 9rem)",
    "hero-font-size": "clamp(2.5rem, 12.6cqw, 16rem)",
    "hero-font-weight": "400",
    "hero-letter-spacing": "-0.055em",
    "hero-line-height": "0.98",
    "hero-line-gap": "clamp(1rem, 2.4vw, 3rem)",
    "hero-ink-blur": "clamp(3px, 0.65vw, 12px)",
    "hero-viewport-height": "100svh",
    "hero-role-wide-size": "clamp(1.25rem, 8.2cqw, 10rem)",
    "hero-role-single-size": "clamp(4rem, 22cqw, 26rem)",
  },
  motion: { duration: 0.65, distance: 22 },
  roleMotion: {
    holdMs: 3200,
    duration: 0.42,
    travel: 18,
    blur: 8,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  },
  heroMotion: {
    lines: 34,
    steps: 84,
    opacity: 0.034,
    speed: 0.008,
    maxPixelRatio: 1.5,
    maxDrops: 8,
    dropLifetime: 65,
  },
};
function vars(values: Record<string, string>) {
  return Object.entries(values)
    .map(
      ([key, value]) =>
        `--${key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}:${value}`,
    )
    .join(";");
}
export const themeCSS = `:root{${vars(theme.tokens)};${vars(theme.light)}}[data-theme="dark"]{${vars(theme.dark)}}`;
