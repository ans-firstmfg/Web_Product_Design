type RibbonVariant = "contact" | "nav" | "divider" | "service";

// Every placement reuses one vector surface from the root layout. The small
// navbar and section marks add no duplicate geometry or client-side lighting.
export function RibbonLoop({
  variant = "contact",
}: {
  variant?: RibbonVariant;
}) {
  return (
    <svg
      className={`ribbon-loop ribbon-loop--${variant}${variant === "contact" ? " contact-ribbon" : ""}`}
      viewBox="0 0 340 340"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <use href="#veluee-ribbon-surface" />
    </svg>
  );
}
