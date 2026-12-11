import { copy } from "@/data/copy";
import Image from "next/image";
import {
  site,
  services,
  experience,
  testimonials,
  sections,
} from "@/data/portfolio";
import { Asterisk } from "@/components/visuals";
import { RibbonLoop } from "@/components/ribbon-loop";
import {
  WorkGallery,
  Reveal,
  Playground,
  ContactForm,
  CopyEmail,
} from "@/components/interactions";
import { SectionHeading, Footer, JsonLd } from "@/components/sections";
import { Hero } from "@/components/hero";
import { PortfolioSections } from "./portfoilo2/page-content";
export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.domain,
          description: site.description,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          url: site.domain,
          jobTitle: site.title,
          email: site.email,
        }}
      />
      <main id="main-content">
        <Hero />
        <PortfolioSections embedded />
        {sections.work && (
          <section className="section work-section" id="work">
            <SectionHeading
              eyebrow={copy.work.eyebrow}
              title={
                <>
                  {copy.work.heading} <em>{copy.work.accent}</em>
                </>
              }
              aside={
                <span className="round-note">
                  {copy.work.note}
                  <br />
                  {copy.work.noteSecond}
                </span>
              }
            />
            <WorkGallery />
            <p className="sample-note">{copy.work.disclosure}</p>
          </section>
        )}
        <div className="belief-strip">
          <span>{copy.beliefs[0]}</span>
          <RibbonLoop variant="divider" />
          <span>{copy.beliefs[1]}</span>
          <RibbonLoop variant="divider" />
          <span>{copy.beliefs[2]}</span>
        </div>
        {sections.about && (
          <section className="section about-section" id="about">
            <div className="about-photo">
              <Image
                src={site.portrait}
                alt={copy.about.portraitAlt}
                width={750}
                height={900}
                sizes="(max-width: 700px) 90vw, 38vw"
              />
              <span className="photo-sticker">
                {copy.about.sticker}
                <br />
                <em>{copy.about.stickerAccent}</em>
                <Asterisk />
              </span>
              <span className="photo-caption">{copy.about.caption}</span>
            </div>
            <Reveal className="about-copy">
              <span className="eyebrow">{copy.about.eyebrow}</span>
              <h2>
                {copy.about.title}
                <br />
                {copy.about.titleSecond}
                <br />
                <em>
                  {copy.about.accent}
                  <br />
                  {copy.about.accentSecond}
                </em>
              </h2>
              <p>{site.about}</p>
              <p className="muted">{site.philosophy}</p>
              <div className="about-skills">
                <span>{copy.about.skills[0]}</span>
                <span>{copy.about.skills[1]}</span>
                <span>{copy.about.skills[2]}</span>
              </div>
              <a className="text-link" href="#contact">
                {copy.about.cta}
              </a>
            </Reveal>
          </section>
        )}
        {sections.services && (
          <section className="section services-section" id="services">
            <SectionHeading
              eyebrow={copy.services.eyebrow}
              title={
                <>
                  {copy.services.heading}
                  <br />
                  {copy.services.headingSecond} <em>{copy.services.accent}</em>
                </>
              }
              aside={
                <p>
                  {copy.services.aside}
                  <br />
                  {copy.services.asideSecond}
                </p>
              }
            />
            <div className="service-list">
              {services.map((s) => (
                <Reveal key={s.title} className="service-row">
                  <h3>{s.title}</h3>
                  <div>
                    <p>{s.description}</p>
                    <span>{s.items}</span>
                  </div>
                  <RibbonLoop variant="service" />
                </Reveal>
              ))}
            </div>
          </section>
        )}
        {sections.experience && (
          <section className="section experience-section" id="experience">
            <div>
              <span className="eyebrow">{copy.experience.eyebrow}</span>
              <h2>
                {copy.experience.heading}
                <br />
                <em>{copy.experience.accent}</em>
              </h2>
              <p className="muted">
                {copy.experience.aside}
                <br />
                {copy.experience.asideSecond}
              </p>
            </div>
            <div className="experience-list">
              {experience.map((e) => (
                <div className="experience-row" key={e.role}>
                  <span>{e.period}</span>
                  <h3>{e.role}</h3>
                  <p>{e.company}</p>
                  <small>{e.detail}</small>
                </div>
              ))}
            </div>
          </section>
        )}
        {sections.playground && (
          <section className="section playground-section" id="playground">
            <SectionHeading
              eyebrow={copy.playground.eyebrow}
              title={
                <>
                  {copy.playground.heading} <em>{copy.playground.accent}</em>
                </>
              }
              aside={
                <p>
                  {copy.playground.aside}
                  <br />
                  {copy.playground.asideSecond}
                </p>
              }
            />
            <Playground />
          </section>
        )}
        {sections.testimonials && (
          <section className="section testimonials-section">
            <span className="eyebrow">{copy.testimonials.eyebrow}</span>
            <div className="quote-grid">
              {testimonials.map((t) => (
                <Reveal key={t.name}>
                  <span className="quote-mark">“</span>
                  <blockquote>{t.quote}</blockquote>
                  <div className="quote-person">
                    <span className="person-initial">
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                    <p>
                      {t.name}
                      <small>{t.role}</small>
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}
        {sections.contact && (
          <section className="section contact-section" id="contact">
            <div className="contact-top">
              <span className="availability">
                <i />
                {site.availability}
              </span>
              <span className="eyebrow">{copy.contact.eyebrow}</span>
            </div>
            <div className="contact-title">
              <h2>
                {copy.contact.heading}
                <br />
                <em>{copy.contact.accent}</em>
              </h2>
              <RibbonLoop />
            </div>
            <div className="contact-bottom">
              <div>
                <p>{copy.contact.aside}</p>
                <a className="email-link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <CopyEmail />
              </div>
              <ContactForm />
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
