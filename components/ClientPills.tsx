"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const clients = [
  { name: "Sonia House", bg: "#FF5A36", fg: "#151515", rotate: -6 },
  { name: "Pullokiska", bg: "#151515", fg: "#F7F6F3", rotate: 4 },
  { name: "Caveman's Burger", bg: "#FFD9CC", fg: "#151515", rotate: -3 },
  { name: "Kellin Kynnet", bg: "#DAD5CE", fg: "#151515", rotate: 7 },
  { name: "Ostim University", bg: "#FFFFFF", fg: "#151515", rotate: -5 },
  { name: "Yemeni Ravintola", bg: "#FF5A36", fg: "#151515", rotate: 3 },
  { name: "Blackstone", bg: "#151515", fg: "#F7F6F3", rotate: -8 },
  { name: "Zenith", bg: "#FFFFFF", fg: "#151515", rotate: 5 },
  { name: "Ansari", bg: "#FFD9CC", fg: "#151515", rotate: -2 },
  { name: "Wecontrol", bg: "#DAD5CE", fg: "#151515", rotate: 6 },
];

// Each pill gets its own slice of the scroll. The last slice ends at 0.85,
// so all pills stay on screen for a moment before the section moves on.
const FIRST = 0.05;
const STEP = 0.075;
const LENGTH = 0.07;

function Pill({
  client,
  index,
  progress,
  still,
}: {
  client: (typeof clients)[number];
  index: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const start = FIRST + index * STEP;
  const range = [start, start + LENGTH];
  const opacity = useTransform(progress, [start, start + LENGTH * 0.4], [0, 1]);
  const y = useTransform(progress, range, [-140, 0]);
  const scale = useTransform(progress, range, [0.6, 1]);
  const rotate = useTransform(progress, range, [client.rotate * 4, client.rotate]);

  return (
    <motion.span
      className="-mx-2 -my-1 whitespace-nowrap rounded-full px-7 py-4 font-display text-2xl font-extrabold tracking-tight md:px-12 md:py-7 md:text-[44px]"
      style={
        still
          ? { background: client.bg, color: client.fg, rotate: client.rotate }
          : { background: client.bg, color: client.fg, opacity, y, scale, rotate }
      }
    >
      {client.name}
    </motion.span>
  );
}

export default function ClientPills() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const captionOpacity = useTransform(scrollYProgress, [0.82, 0.9], [0, 1]);

  return (
    // The section is tall. The inner box sticks to the screen while you scroll,
    // and the pills drop in one by one.
    <section ref={ref} className={still ? "" : "h-[320vh]"}>
      <div className="guides sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden px-5 md:px-6">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center">
          {clients.map((c, i) => (
            <Pill key={c.name} client={c} index={i} progress={scrollYProgress} still={still} />
          ))}
        </div>
        <motion.p
          className="mt-14 max-w-[19rem] text-[17px] leading-snug md:ml-[62.5%]"
          style={still ? undefined : { opacity: captionOpacity }}
        >
          <strong>Our clients</strong> — are restaurants, spas, founders and
          institutions making progress.
        </motion.p>
      </div>
    </section>
  );
}
