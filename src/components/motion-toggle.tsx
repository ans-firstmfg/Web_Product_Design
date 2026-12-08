"use client";

import { useEffect, useState } from "react";
import { copy } from "@/data/copy";

export function MotionToggle() {
  const [enabled, setEnabled] = useState(true);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      let saved = true;
      try {
        saved = localStorage.getItem("veluee-motion") !== "off";
      } catch {
        /* Storage is optional. */
      }
      const next = saved && !preference.matches;
      setReduced(preference.matches);
      setEnabled(next);
      document.documentElement.dataset.motion = next ? "on" : "off";
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  function toggle() {
    const next = !enabled;
    setEnabled(next);
    document.documentElement.dataset.motion = next ? "on" : "off";
    try {
      localStorage.setItem("veluee-motion", next ? "on" : "off");
    } catch {
      /* Storage is optional. */
    }
  }
  return (
    <button
      className="motion-control"
      role="switch"
      aria-checked={enabled}
      aria-label={copy.hero.motionLabel}
      disabled={reduced}
      title={reduced ? copy.hero.reducedMotionHint : copy.hero.motionLabel}
      onClick={toggle}
    >
      {copy.hero.motion}
      <span className="motion-track" aria-hidden="true">
        <span />
      </span>
    </button>
  );
}
