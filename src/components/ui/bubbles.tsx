"use client";

import { useEffect, useId, useRef, useState, type HTMLAttributes } from "react";
import { useHeroMotion } from "@/hooks/use-hero-motion";
import { theme } from "@/config/theme";
import { cn } from "@/lib/utils";

export interface BubblesProps extends HTMLAttributes<HTMLDivElement> {
  clearing?: number;
  lineWidth?: number;
  size?: number;
  paused?: boolean;
}
type Bubble = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
  depth: number;
  pop: number | null;
};
type Point = { x: number; y: number };
const stillBubbles = [
  [0.05, 0.18, 0.8],
  [0.18, 0.08, 0.55],
  [0.91, 0.16, 1.1],
  [0.78, 0.07, 0.65],
  [0.08, 0.66, 1.05],
  [0.95, 0.51, 0.7],
  [0.16, 0.89, 0.6],
  [0.86, 0.85, 0.95],
  [0.43, 0.08, 0.5],
  [0.62, 0.93, 0.55],
  [0.03, 0.42, 0.45],
  [0.98, 0.94, 0.6],
];
const clamp = (value: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));

// Original, dependency-free canvas artwork. This is not the paid shadcn.io component.
export function Bubbles({
  className,
  children,
  clearing = 1,
  lineWidth = 0.5,
  size = 29,
  paused = false,
  ...props
}: BubblesProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef<{ sync: () => void } | null>(null);
  const playback = useHeroMotion(root);
  const playing = playback && !paused;
  const playingRef = useRef(playing);
  const [ready, setReady] = useState(false);
  const gradientId = `bubbles-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const host = root.current;
    const surface = canvas.current;
    const context = surface?.getContext("2d");
    if (!host || !surface || !context) return;
    const settings = theme.bubbles;
    const centerClearing = clamp(clearing);
    const bubbleSize = Math.max(1, size);
    const rimWidth = Math.max(0.1, lineWidth);
    let width = 1,
      height = 1,
      frame = 0,
      lastTime = 0,
      time = 0;
    let pointer: Point | null = null;
    let bubbles: Bubble[] = [];
    let palette: string[] = [];
    let opacity = 0.7;
    let seed = 39;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const tint = (color: string, alpha: number) => {
      const hex = color.trim().replace("#", "");
      const rgb =
        hex.length === 6
          ? [0, 2, 4].map((offset) =>
              parseInt(hex.slice(offset, offset + 2), 16),
            )
          : [100, 150, 180];
      return `rgba(${rgb.join(",")},${clamp(alpha)})`;
    };
    function readPalette() {
      const style = getComputedStyle(host!);
      palette = settings.colorTokens.map((token) =>
        style.getPropertyValue(token).trim(),
      );
      opacity =
        Number.parseFloat(style.getPropertyValue("--bubbles-opacity")) || 0.7;
    }
    function position(bubble: Bubble): Point {
      return {
        x:
          bubble.x * width +
          Math.sin(time * 0.45 + bubble.phase) * settings.wobble,
        y: bubble.y * height,
      };
    }
    function strength(point: Point) {
      const distance = Math.hypot(
        (point.x / width - 0.5) / 0.48,
        (point.y / height - 0.49) / 0.34,
      );
      const edge = clamp((distance - 0.7) / 0.4);
      const smoothEdge = edge * edge * (3 - 2 * edge);
      return 1 - centerClearing * (1 - smoothEdge);
    }
    function draw() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      for (const bubble of bubbles) {
        const point = position(bubble);
        if (pointer && playingRef.current) {
          const dx = point.x - pointer.x,
            dy = point.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          const push =
            Math.max(0, 1 - distance / settings.pointerReach) *
            settings.pointerPush;
          if (distance > 0) {
            point.x += (dx / distance) * push;
            point.y += (dy / distance) * push;
          }
        }
        const alpha = opacity * (0.45 + bubble.depth * 0.55) * strength(point);
        if (alpha < 0.01) continue;
        const radius = bubble.radius;
        context.save();
        context.globalAlpha = alpha;
        if (bubble.pop !== null) {
          const progress = clamp(bubble.pop / settings.popDuration);
          context.globalAlpha *= 1 - progress;
          context.beginPath();
          context.arc(
            point.x,
            point.y,
            radius * (1 + progress * 0.8),
            0,
            Math.PI * 2,
          );
          context.strokeStyle = tint(palette[1], 0.65);
          context.lineWidth = rimWidth;
          context.stroke();
          context.restore();
          continue;
        }
        const film = context.createRadialGradient(
          point.x - radius * 0.35,
          point.y - radius * 0.35,
          0,
          point.x,
          point.y,
          radius,
        );
        film.addColorStop(0, tint(palette[1], 0.015));
        film.addColorStop(0.75, tint(palette[2], 0.025));
        film.addColorStop(1, tint(palette[0], 0.09));
        context.beginPath();
        context.arc(point.x, point.y, radius, 0, Math.PI * 2);
        context.fillStyle = film;
        context.fill();
        const rim = context.createLinearGradient(
          point.x - radius,
          point.y - radius,
          point.x + radius,
          point.y + radius,
        );
        palette.forEach((color, index) =>
          rim.addColorStop(index / (palette.length - 1), tint(color, 0.8)),
        );
        context.strokeStyle = rim;
        context.lineWidth = rimWidth;
        context.stroke();
        context.beginPath();
        context.arc(
          point.x,
          point.y,
          radius * 0.92,
          Math.PI * 1.08,
          Math.PI * 1.55,
        );
        context.strokeStyle = tint(palette[1], 0.38);
        context.lineWidth = Math.max(0.7, rimWidth * 1.6);
        context.stroke();
        context.restore();
      }
    }
    function tick(timestamp: number) {
      frame = 0;
      if (!playingRef.current) return;
      const elapsed = lastTime
        ? Math.min((timestamp - lastTime) / 1000, 0.05)
        : 0;
      lastTime = timestamp;
      time += elapsed;
      for (const bubble of bubbles) {
        if (bubble.pop !== null) {
          bubble.pop += elapsed;
          if (bubble.pop > settings.popDuration) {
            bubble.pop = null;
            bubble.y = 1 + bubble.radius / height;
          }
        } else {
          bubble.y -= (bubble.speed * elapsed) / height;
          if (bubble.y * height < -bubble.radius)
            bubble.y = 1 + bubble.radius / height;
        }
      }
      draw();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      if (!playingRef.current) pointer = null;
      draw();
      if (playingRef.current) frame = requestAnimationFrame(tick);
    }
    function resize() {
      const bounds = host!.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        settings.maxPixelRatio,
      );
      surface!.width = Math.round(width * ratio);
      surface!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      seed = 39;
      const count = Math.round(
        clamp(
          ((width * height) / (1280 * 720)) * settings.count,
          12,
          settings.maxCount,
        ),
      );
      bubbles = Array.from({ length: count }, () => {
        const depth = 0.25 + random() * 0.75;
        return {
          x: 0.02 + random() * 0.96,
          y: random(),
          radius: bubbleSize * (0.45 + depth * 0.7),
          speed: settings.riseSpeed * (0.5 + depth),
          phase: random() * Math.PI * 2,
          depth,
          pop: null,
        };
      });
      readPalette();
      sync();
      setReady(true);
    }
    function track(event: PointerEvent) {
      if (!playingRef.current || event.pointerType !== "mouse") {
        pointer = null;
        return;
      }
      const bounds = host!.getBoundingClientRect();
      const x = event.clientX - bounds.left,
        y = event.clientY - bounds.top;
      pointer = x >= 0 && y >= 0 && x <= width && y <= height ? { x, y } : null;
    }
    function pop(event: PointerEvent) {
      track(event);
      if (
        !pointer ||
        (event.target instanceof Element &&
          event.target.closest("a,button,input,textarea,label,[role=switch]"))
      )
        return;
      for (const bubble of bubbles) {
        const point = position(bubble);
        if (
          bubble.pop === null &&
          strength(point) > 0.2 &&
          Math.hypot(point.x - pointer.x, point.y - pointer.y) <=
            bubble.radius + 12
        )
          bubble.pop = 0;
      }
    }
    controls.current = { sync };
    const observer = new ResizeObserver(resize);
    const colorObserver = new MutationObserver(() => {
      readPalette();
      draw();
    });
    observer.observe(host);
    colorObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    window.addEventListener("pointermove", track, { passive: true });
    window.addEventListener("pointerdown", pop, { passive: true });
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      colorObserver.disconnect();
      window.removeEventListener("pointermove", track);
      window.removeEventListener("pointerdown", pop);
      controls.current = null;
    };
  }, [clearing, lineWidth, size]);

  useEffect(() => {
    playingRef.current = playing;
    controls.current?.sync();
  }, [playing]);

  return (
    <div
      ref={root}
      className={cn("bubbles", className)}
      data-slot="bubbles"
      data-ready={ready}
      data-playing={playing}
      data-clearing={clearing}
      data-line-width={lineWidth}
      data-size={size}
      {...props}
    >
      <svg
        className="bubbles-fallback"
        width="100%"
        height="100%"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop stopColor="var(--bubbles-pink)" />
            <stop offset=".35" stopColor="var(--bubbles-blue)" />
            <stop offset=".7" stopColor="var(--bubbles-mint)" />
            <stop offset="1" stopColor="var(--bubbles-lilac)" />
          </linearGradient>
        </defs>
        {stillBubbles.map(([x, y, depth], index) => (
          <circle
            key={index}
            cx={`${x * 100}%`}
            cy={`${y * 100}%`}
            r={Math.max(1, size) * depth}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={lineWidth}
            opacity={0.5}
          />
        ))}
      </svg>
      <canvas ref={canvas} className="bubbles-canvas" aria-hidden="true" />
      {children && <div className="bubbles-content">{children}</div>}
    </div>
  );
}
