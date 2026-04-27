"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Wraps the app with Lenis smooth scroll.
 * Runs a manual RAF loop so Lenis ticks in sync with the browser.
 * Fully cleaned up on unmount — no memory leaks.
 */
export default function SmoothScrollProvider({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return children;
}
