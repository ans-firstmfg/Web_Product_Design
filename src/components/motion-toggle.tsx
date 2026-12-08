"use client";

import { useEffect, useState } from "react";
import { copy } from "@/data/copy";
import { Switch } from "@/components/ui/switch";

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
  function toggle(next: boolean) {
    setEnabled(next);
    document.documentElement.dataset.motion = next ? "on" : "off";
    try {
      localStorage.setItem("veluee-motion", next ? "on" : "off");
    } catch {
      /* Storage is optional. */
    }
  }
  return (
    <label
      className="motion-control"
      htmlFor="hero-motion"
      title={reduced ? copy.hero.reducedMotionHint : copy.hero.motionLabel}
    >
      {copy.hero.motion}
      <Switch
        id="hero-motion"
        className="motion-switch"
        checked={enabled}
        disabled={reduced}
        onCheckedChange={toggle}
        aria-label={copy.hero.motionLabel}
      />
    </label>
  );
}
