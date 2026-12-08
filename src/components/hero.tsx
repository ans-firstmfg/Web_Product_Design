"use client";

import { useEffect, useRef } from "react";
import { copy } from "@/data/copy";
import { site } from "@/data/portfolio";
import { theme } from "@/config/theme";

// A lightweight, original ink field. No images, video, or WebGL dependency.
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!section || !canvas || !context) return;
    const settings = theme.heroMotion;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1;
    let height = 1;
    let frame = 0;
    let time = 0;
    let visible = true;
    let playing = false;
    let ink = "37,37,34";
    let pointer = { x: 0.65, y: 0.48, strength: 0 };
    const drops: { x: number; y: number; age: number }[] = [];

    function draw() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      // Layered flowing contours read as a soft fold in the paper.
      for (let line = 0; line < settings.lines; line++) {
        const depth = line / settings.lines;
        context.beginPath();
        for (let step = 0; step <= settings.steps; step++) {
          const u = step / settings.steps;
          const x = width * (0.28 + u * 0.8);
          const envelope = Math.sin(Math.PI * u) ** 1.4;
          const wave =
            Math.sin(u * 8.2 + time + depth * 1.5) * 0.055 +
            Math.sin(u * 15 - time * 0.6 + depth * 2) * 0.016;
          const distance = (u - pointer.x) ** 2;
          const nudge =
            Math.exp(-distance * 22) *
            (pointer.y - 0.5) *
            pointer.strength *
            0.18;
          const y =
            height * (0.46 + (depth - 0.5) * 0.19 + (wave + nudge) * envelope);
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.strokeStyle = `rgba(${ink},${settings.opacity * (0.35 + Math.sin(depth * Math.PI))})`;
        context.lineWidth =
          height * (0.006 + Math.sin(depth * Math.PI) * 0.012);
        context.lineCap = "round";
        context.stroke();
      }
      for (const drop of drops) {
        const radius = 3 + drop.age * 0.55;
        context.beginPath();
        context.ellipse(
          drop.x * width,
          drop.y * height,
          radius,
          radius * 0.6,
          drop.age * 0.008,
          0,
          Math.PI * 2,
        );
        context.strokeStyle = `rgba(${ink},${Math.max(0, 0.2 - drop.age / 260)})`;
        context.lineWidth = 1.4;
        context.stroke();
      }
    }

    function tick() {
      frame = 0;
      if (!playing || !visible || document.hidden) return;
      time += settings.speed;
      pointer.strength *= 0.985;
      drops.forEach((drop) => drop.age++);
      while (drops[0]?.age > settings.dropLifetime) drops.shift();
      draw();
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      playing =
        document.documentElement.dataset.motion !== "off" && !reduced.matches;
      const color = getComputedStyle(section!).color.match(/[\d.]+/g);
      if (color) ink = color.slice(0, 3).join(",");
      cancelAnimationFrame(frame);
      frame = 0;
      draw();
      if (playing && visible && !document.hidden)
        frame = requestAnimationFrame(tick);
    }

    function resize() {
      const header = document.querySelector(".site-header");
      if (header)
        section!.style.setProperty(
          "--hero-header-space",
          `${header.getBoundingClientRect().height}px`,
        );
      const bounds = section!.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        settings.maxPixelRatio,
      );
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      sync();
    }

    function move(event: PointerEvent) {
      if (!playing) return;
      const bounds = section!.getBoundingClientRect();
      pointer = {
        x: (event.clientX - bounds.left) / width,
        y: (event.clientY - bounds.top) / height,
        strength: 1,
      };
    }
    function drop(event: PointerEvent) {
      if (!playing || (event.target as HTMLElement).closest("a,button")) return;
      move(event);
      if (drops.length >= settings.maxDrops) drops.shift();
      drops.push({ x: pointer.x, y: pointer.y, age: 0 });
    }

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const themeObserver = new MutationObserver(sync);
    resizeObserver.observe(section);
    visibilityObserver.observe(section);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-motion"],
    });
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerdown", drop);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerdown", drop);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-reference"
      aria-labelledby="hero-title"
    >
      <svg
        className="hero-static-field"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M400 312C552 305 608 361 731 335S920 291 1021 337 1220 375 1440 321L1440 433C1251 490 1135 407 1008 420S829 468 713 409 518 350 400 366Z"
          fill="currentColor"
          opacity=".055"
        />
        <path
          d="M425 338C602 334 616 385 752 362S941 327 1051 370 1255 415 1440 356"
          stroke="currentColor"
          strokeWidth="15"
          opacity=".07"
          fill="none"
        />
        <path
          d="M470 355C621 344 682 408 795 388S955 356 1092 409 1301 410 1440 392"
          stroke="currentColor"
          strokeWidth="7"
          opacity=".085"
          fill="none"
        />
        <path
          d="M492 371C641 356 702 423 824 409S982 394 1101 438 1318 451 1440 412"
          stroke="currentColor"
          strokeWidth="4"
          opacity=".055"
          fill="none"
        />
      </svg>
      <canvas ref={canvasRef} className="hero-ink-field" aria-hidden="true" />
      <svg
        className="hero-ink-specks"
        viewBox="0 0 100 65"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="18" cy="21" r="10" />
        <circle cx="49" cy="36" r="5" />
        <ellipse cx="71" cy="47" rx="11" ry="4" transform="rotate(28 71 47)" />
      </svg>
      <div className="hero-headline-area">
        <h1
          id="hero-title"
          aria-label={`${site.name}, ${copy.hero.accessibleTitle}`}
        >
          <span className="hero-word hero-word--first">{copy.hero.line1}</span>
          <span className="hero-word hero-word--second">{copy.hero.line2}</span>
        </h1>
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
