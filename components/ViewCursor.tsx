"use client";

import { useEffect, useRef } from "react";

/** A round badge that follows the mouse over anything with a data-cursor label. */
export default function ViewCursor({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const target = e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
      el.dataset.on = target ? "1" : "";
      if (target) el.firstElementChild!.textContent = target.getAttribute("data-cursor");
    };
    const onLeave = () => (el.dataset.on = "");

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="view-cursor">
      <span>{label}</span>
    </div>
  );
}
