"use client";

import { useEffect, useRef } from "react";
import { copy } from "@/data/copy";
import { site } from "@/data/portfolio";
import { theme } from "@/config/theme";
import { AnimatedHeroRoles } from "./animated-hero-roles";
import { Bubbles } from "./ui/bubbles";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const header = document.querySelector(".site-header");
    if (!section || !header) return;
    const resize = () =>
      section.style.setProperty(
        "--hero-header-space",
        `${header.getBoundingClientRect().height}px`,
      );
    const observer = new ResizeObserver(resize);
    observer.observe(header);
    resize();
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={sectionRef}
      className="hero-reference"
      aria-labelledby="hero-title"
    >
      <Bubbles
        className="hero-bubbles min-h-[32rem]"
        clearing={theme.bubbles.clearing}
        lineWidth={theme.bubbles.lineWidth}
        size={theme.bubbles.size}
      />
      <div className="hero-headline-area">
        <AnimatedHeroRoles />
      </div>
      <div className="hero-reference-footer">
        <div className="hero-role">
          <p>{site.title}</p>
          <p>{site.location}</p>
        </div>
        <div className="hero-scroll-area">
          <span className="hero-interaction-hint">
            {copy.hero.interactionHint}
          </span>
          <a className="hero-scroll" href="#work">
            {copy.hero.scroll}
            <span aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
