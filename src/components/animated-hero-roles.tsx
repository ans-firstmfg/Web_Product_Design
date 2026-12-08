"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { copy } from "@/data/copy";
import { site } from "@/data/portfolio";
import { theme } from "@/config/theme";
import { useHeroMotion } from "@/hooks/use-hero-motion";

export function AnimatedHeroRoles() {
  const heading = useRef<HTMLHeadingElement>(null);
  const playing = useHeroMotion(heading);
  const [index, setIndex] = useState(0);
  const roles = copy.hero.roles;
  const role = roles[index];
  useEffect(() => {
    if (!playing || roles.length < 2) return;
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % roles.length),
      theme.roleMotion.holdMs,
    );
    return () => window.clearTimeout(timer);
  }, [playing, index, roles.length]);

  return (
    <h1
      ref={heading}
      id="hero-title"
      className="hero-rotator"
      aria-label={`${site.name}: ${roles.map((item) => item.label).join(", ")}`}
      data-role={role.id}
      data-playing={playing}
    >
      {/* A stable guide reserves the same space for every role and transition. */}
      <span className="hero-headline-sizer" aria-hidden="true">
        <span className="hero-word">{copy.hero.line1}</span>
        <span className="hero-word hero-word--second">{copy.hero.line2}</span>
      </span>
      {/* The accessible heading lists all roles once, without repeated live announcements. */}
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={role.id}
          className={`hero-role-slide hero-role-slide--${role.layout}`}
          aria-hidden="true"
          initial={{
            opacity: 0,
            y: theme.roleMotion.travel,
            filter: `blur(${theme.roleMotion.blur}px)`,
          }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{
            opacity: 0,
            y: -theme.roleMotion.travel,
            filter: `blur(${theme.roleMotion.blur}px)`,
          }}
          transition={{
            duration: playing ? theme.roleMotion.duration : 0,
            ease: theme.roleMotion.ease,
          }}
        >
          {role.lines.map((line, lineIndex) => (
            <span
              key={line}
              className={`hero-word${lineIndex > 0 ? " hero-word--second" : ""}`}
            >
              {line}
            </span>
          ))}
        </motion.span>
      </AnimatePresence>
    </h1>
  );
}
