import { copy } from "@/data/copy";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "@/data/portfolio";
import { ProjectVisual } from "@/components/visuals";
import { Footer, JsonLd } from "@/components/sections";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} — ${p.subtitle}`,
    description: p.description,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: {
      title: `${p.title} — Veluee`,
      description: p.description,
      url: `${site.domain}/work/${p.slug}/`,
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.title} — Veluee`,
      description: p.description,
      images: ["/og-image.png"],
    },
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const p = projects[index];
  if (!p) notFound();
  const next = projects[(index + 1) % projects.length];
  return (
    <>
      <main id="main-content" className="case-study">
        <Link className="text-link" href="/#work">
          {copy.caseStudy.back}
        </Link>
        <div className="case-heading">
          <span className="eyebrow">
            {p.category} · {p.year} · {copy.caseStudy.label}
          </span>
          <h1>
            {p.title}
            <span>®</span>
          </h1>
          <p>{p.subtitle}</p>
        </div>
        <ProjectVisual variant={p.visual} />
        <section className="case-overview">
          <div>
            <span className="eyebrow">{copy.caseStudy.overview}</span>
            <h2>{p.description}</h2>
          </div>
          <div>
            <span className="eyebrow">{copy.caseStudy.scope}</span>
            {p.deliverables.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </div>
        </section>
        <div className="case-story">
          {[
            { title: copy.caseStudy.challenge, text: p.challenge },
            { title: copy.caseStudy.approach, text: p.approach },
            { title: copy.caseStudy.result, text: p.outcome },
          ].map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
        </div>
        <div className="case-next">
          <span className="eyebrow">{copy.caseStudy.next}</span>
          <Link href={`/work/${next.slug}/`}>
            {next.title}
            <span>{copy.work.explore}</span>
          </Link>
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.title,
            description: p.description,
            url: `${site.domain}/work/${p.slug}/`,
            creator: { "@type": "Person", name: site.name, url: site.domain },
            genre: p.category,
          }}
        />
      </main>
      <Footer />
    </>
  );
}
