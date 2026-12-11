import { CreativeCollage, FoundationSection, TeamSection } from "./sections";
import styles from "./portfoilo2.module.css";

// The alternate route and homepage render one shared set of sections.
// The collage supplies the standalone heading; embedded content keeps the homepage h1.
export function PortfolioSections({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const Container = embedded ? "div" : "main";
  return (
    <Container
      id={embedded ? undefined : "main-content"}
      className={styles.page + (embedded ? " " + styles.embedded : "")}
    >
      <CreativeCollage primaryHeading={!embedded} />
      <section
        className={styles.manifesto}
        aria-label="A single source of truth"
      >
        <svg
          className={styles.globe}
          viewBox="0 0 400 400"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="200" cy="200" r="193" />
          <ellipse cx="200" cy="200" rx="96" ry="193" />
          <ellipse cx="200" cy="200" rx="193" ry="96" />
          <path d="M7 200h386M200 7v386" />
        </svg>
        <p>
          As lorem ipsum agents expand across
          <br className={styles.desktopBreak} /> the enterprise, the need for a
          singular
          <br className={styles.desktopBreak} /> source of truth has never been
          more
          <br className={styles.desktopBreak} /> critical. Lumio unifies your
          strategy.
        </p>
      </section>
      <FoundationSection />
      <TeamSection />
    </Container>
  );
}
