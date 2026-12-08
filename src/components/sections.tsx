import { copy } from "@/data/copy";
import type { ReactNode } from "react";
import { site } from "@/data/portfolio";
import { Asterisk } from "./visuals";
export function SectionHeading({
  eyebrow,
  title,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {aside && <div className="heading-aside">{aside}</div>}
    </div>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <a href="/" className="wordmark">
        {site.name.toLowerCase()}
        <span>®</span>
      </a>
      <span>
        © 2026 {site.name}. {copy.footer.credit}
      </span>
      <div>
        {site.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
            {s.label}
          </a>
        ))}
      </div>
      <a className="back-top" href="#top">
        {copy.footer.back} <Asterisk />
      </a>
    </footer>
  );
}
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
