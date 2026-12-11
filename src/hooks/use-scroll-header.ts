"use client";

import { useEffect, useState, type RefObject } from "react";

export function useScrollHeader(target: RefObject<HTMLElement | null>) {
  const [state, setState] = useState({ hidden: false, scrolled: false });

  useEffect(() => {
    const header = target.current;
    if (!header) return;
    const root = document.documentElement;
    let lastY = Math.max(0, window.scrollY);
    let direction = 0,
      travel = 0,
      height = 0,
      frame = 0,
      hidden = false;

    function publish(scrolled: boolean) {
      const next = { hidden, scrolled };
      setState((current) =>
        current.hidden === next.hidden && current.scrolled === next.scrolled
          ? current
          : next,
      );
    }
    function update() {
      frame = 0;
      // Clamp elastic overscroll so reaching either end does not flip direction.
      const maximum = Math.max(0, root.scrollHeight - window.innerHeight);
      const y = Math.max(0, Math.min(window.scrollY, maximum));
      const delta = y - lastY;
      const focused = document.activeElement;
      const keyboardFocus =
        focused instanceof Element &&
        header!.contains(focused) &&
        focused.matches(":focus-visible");

      if (y <= height || keyboardFocus) {
        hidden = false;
        direction = 0;
        travel = 0;
      } else if (Math.abs(delta) >= 0.5) {
        const nextDirection = Math.sign(delta);
        if (nextDirection !== direction) {
          direction = nextDirection;
          travel = 0;
        }
        travel += Math.abs(delta);
        if (direction > 0 && travel >= 12) hidden = true;
        if (direction < 0 && travel >= 8) hidden = false;
      }
      lastY = y;
      publish(y > 8);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function measure() {
      height = header!.getBoundingClientRect().height;
      root.style.setProperty("--site-header-height", height + "px");
      schedule();
    }
    function reveal() {
      hidden = false;
      publish(window.scrollY > 8);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(header);
    header.addEventListener("focusin", reveal);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      header.removeEventListener("focusin", reveal);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.style.removeProperty("--site-header-height");
    };
  }, [target]);

  return state;
}
