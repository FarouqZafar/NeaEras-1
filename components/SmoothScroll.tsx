"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Eases the mouse wheel so the page glides. Touch screens keep their own scroll. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.085, // lower = longer glide
      wheelMultiplier: 0.9,
      autoRaf: true,
      anchors: true, // menu links like /#services glide too
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
