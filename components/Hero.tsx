"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import RevealLine from "./RevealLine";
import type { Dict } from "@/i18n";

const VIDEO_SRC = "/video/hero.mp4";
const DISSOLVE_MS = 650;

export default function Hero({ t }: { t: Dict["hero"]; size?: string }) {
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const activeSlotRef = useRef<0 | 1>(0);
  const transitioningRef = useRef(false);

  // `topSlot` is the incoming/active layer dissolving smoothly over the outgoing layer
  // so the dark background never bleeds through during the crossfade.
  const [topSlot, setTopSlot] = useState<0 | 1>(0);
  const [fadingIn, setFadingIn] = useState<0 | 1 | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const vidA = videoARef.current;
    const vidB = videoBRef.current;
    if (!vidA || !vidB) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      vidA.pause();
      vidB.pause();
      setReady(true);
      return;
    }

    let rafId = 0;
    let swapTimer: ReturnType<typeof setTimeout> | null = null;

    const safePlay = (video: HTMLVideoElement) => {
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    };

    vidA.currentTime = 0;
    vidB.currentTime = 0;
    vidB.pause();
    safePlay(vidA);

    const tick = () => {
      const current = activeSlotRef.current === 0 ? vidA : vidB;
      const next = activeSlotRef.current === 0 ? vidB : vidA;

      if (!transitioningRef.current && current.duration > 0.8 && !current.paused) {
        const lead = Math.min(DISSOLVE_MS / 1000 + 0.08, current.duration * 0.25);
        if (current.duration - current.currentTime <= lead) {
          transitioningRef.current = true;
          next.currentTime = 0;
          safePlay(next);

          const nextSlot: 0 | 1 = activeSlotRef.current === 0 ? 1 : 0;
          activeSlotRef.current = nextSlot;
          setTopSlot(nextSlot);
          setFadingIn(nextSlot);

          // Reset the outgoing video silently only after the dissolve completes.
          swapTimer = setTimeout(() => {
            current.pause();
            current.currentTime = 0;
            setFadingIn(null);
            transitioningRef.current = false;
          }, DISSOLVE_MS + 80);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onVisibility = () => {
      const active = activeSlotRef.current === 0 ? vidA : vidB;
      if (document.hidden) {
        vidA.pause();
        vidB.pause();
      } else {
        safePlay(active);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      if (swapTimer) clearTimeout(swapTimer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const layerClass = (slot: 0 | 1) => {
    const isTop = topSlot === slot;
    const isDissolving = fadingIn === slot;
    if (!ready) return "z-0 opacity-0";
    if (isTop) {
      return isDissolving
        ? "z-20 opacity-100 transition-opacity duration-[650ms] ease-in-out"
        : "z-20 opacity-100";
    }
    // Keep the outgoing video solid underneath during dissolve, then hide cleanly.
    return fadingIn !== null ? "z-10 opacity-100" : "z-0 opacity-0";
  };

  return (
    <section className="relative bg-white text-[#111111]">
      {/* Upper editorial hero header — sized so the video peeks into the first viewport */}
      <div className="mx-auto flex min-h-[78svh] w-full max-w-[1440px] flex-col justify-end px-6 pb-12 pt-32 md:min-h-[82svh] md:px-12 md:pb-16 lg:px-16 lg:pb-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-12">
          <h1 className="max-w-[14ch] font-sans text-[clamp(2.75rem,6.3vw,5.6rem)] font-normal leading-[1.03] tracking-[-0.04em] text-[#111111]">
            {t.lines.map((line, i) => (
              <RevealLine key={line} index={i}>
                {line}
              </RevealLine>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[300px] text-[14px] leading-[1.55] text-[#8E8E8E] md:max-w-[310px] md:pb-2 md:text-[15px]"
          >
            {t.blurb}
          </motion.p>
        </div>
      </div>

      {/* Full-bleed zero-dip seamless dissolving hero video */}
      <div className="relative h-[62svh] min-h-[380px] max-h-[1040px] w-full overflow-hidden bg-[#0E0E0E] sm:h-[74svh] md:h-[90svh]">
        <video
          ref={videoARef}
          src={VIDEO_SRC}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onCanPlay={() => setReady(true)}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover will-change-[opacity] ${layerClass(0)}`}
        />
        <video
          ref={videoBRef}
          src={VIDEO_SRC}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onCanPlay={() => setReady(true)}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover will-change-[opacity] ${layerClass(1)}`}
        />
      </div>
    </section>
  );
}
