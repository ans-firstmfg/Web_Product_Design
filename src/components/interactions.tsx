"use client";
import { copy } from "@/data/copy";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type FormEvent,
} from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { site, projects, filters, playgroundItems } from "@/data/portfolio";
import { theme } from "@/config/theme";
import { Asterisk, ProjectVisual } from "./visuals";
import { RibbonLoop } from "./ribbon-loop";
import { MotionToggle } from "./motion-toggle";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { useScrollHeader } from "@/hooks/use-scroll-header";
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={false}
        whileInView={
          reduced ? {} : { opacity: [0.65, 1], y: [theme.motion.distance, 0] }
        }
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: theme.motion.duration }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const { hidden, scrolled } = useScrollHeader(headerRef);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const next = localStorage.getItem("veluee-theme") === "dark";
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
  }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("veluee-theme", next ? "dark" : "light");
  }
  return (
    <header
      ref={headerRef}
      className="site-header"
      data-hidden={hidden}
      data-scrolled={scrolled}
    >
      <Link href="/" className="wordmark" aria-label="Veluee home">
        {site.name.toLowerCase()}
        <span>®</span>
      </Link>
      <nav aria-label="Main navigation">
        {site.navigation.map((n) => (
          <Link key={n.label} href={n.href}>
            {n.label}
          </Link>
        ))}
        <a className="nav-contact" href="/#contact">
          {copy.contact.navLabel} <RibbonLoop variant="nav" />
        </a>
        <MotionToggle />
        <button
          className="theme-toggle"
          onClick={toggle}
          aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
          aria-pressed={dark}
        >
          {dark ? "☀" : "◐"}
        </button>
      </nav>
    </header>
  );
}
export function WorkGallery() {
  const [filter, setFilter] = useState<string>("All work");
  return (
    <>
      <div className="work-toolbar">
        <p>{copy.work.intro}</p>
        <div className="filters" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
              {f === "All work" && (
                <sup>{String(projects.length).padStart(2, "0")}</sup>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="work-grid" aria-live="polite">
        {projects
          .filter((p) => filter === "All work" || p.category === filter)
          .map((p) => (
            <Reveal key={p.slug}>
              <Link className="project-card" href={`/work/${p.slug}/`}>
                <div className="project-image">
                  <ProjectVisual variant={p.visual} />
                  <span className="project-open">{copy.work.explore}</span>
                </div>
                <div className="project-info">
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.subtitle}</p>
                  </div>
                  <div className="project-tags">
                    {p.tags.map((t) => (
                      <Badge key={t} variant="outline" className="project-tag">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
      </div>
    </>
  );
}
export function Playground() {
  const [spinning, setSpinning] = useState(false);
  const [serif, setSerif] = useState(false);
  const [color, setColor] = useState(false);
  return (
    <div className="play-grid">
      {playgroundItems.map((p, i) => (
        <button
          key={p.title}
          className={`play-item play-${p.visual} ${i === 0 && spinning ? "is-spinning" : ""} ${i === 1 && serif ? "is-serif" : ""} ${i === 2 && color ? "is-color" : ""}`}
          onClick={() =>
            i === 0
              ? setSpinning(!spinning)
              : i === 1
                ? setSerif(!serif)
                : setColor(!color)
          }
          aria-label={`${p.title}: ${i === 0 ? "toggle motion" : i === 1 ? "change typeface" : "change color"}`}
          aria-pressed={i === 0 ? spinning : i === 1 ? serif : color}
        >
          <div className="play-art">
            {i === 0 ? (
              <Asterisk />
            ) : i === 1 ? (
              <span>
                Aa<span>!</span>
              </span>
            ) : (
              <div className="sculpture">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
          <div className="play-label">
            <span>
              {p.title}
              <small>{p.kind}</small>
            </span>
            <span className="play-control">
              {i === 0
                ? spinning
                  ? "Pause"
                  : "Play"
                : i === 1
                  ? "Try type"
                  : "Mix it up"}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
export function ContactForm() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = `Project enquiry from ${form.get("name")}`;
    const body = `Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setReady(true);
  }
  return (
    <div className="contact-form-wrap">
      <Button
        className="button button-dark"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="project-form"
      >
        {open ? copy.contact.close : copy.contact.open}
        <span>✳</span>
      </Button>
      {open && (
        <form id="project-form" className="contact-form" onSubmit={submit}>
          <div className="form-row">
            <label>
              {copy.contact.name}
              <Input
                name="name"
                autoComplete="name"
                required
                placeholder={copy.contact.namePlaceholder}
                maxLength={100}
              />
            </label>
            <label>
              {copy.contact.email}
              <Input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder={copy.contact.emailPlaceholder}
              />
            </label>
          </div>
          <label>
            {copy.contact.message}
            <Textarea
              name="message"
              required
              rows={4}
              placeholder={copy.contact.messagePlaceholder}
              maxLength={5000}
            />
          </label>
          <Button className="button button-dark" type="submit">
            {copy.contact.submit}
          </Button>
          <p role="status">{ready ? copy.contact.ready : copy.contact.help}</p>
        </form>
      )}
    </div>
  );
}
export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="copy-email"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2400);
        } catch {
          window.location.href = `mailto:${site.email}`;
        }
      }}
      aria-label="Copy email address"
    >
      {copied ? copy.contact.copied : copy.contact.copy}
      <span aria-hidden="true">{copied ? "✓" : "▣"}</span>
    </button>
  );
}
