"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function RevealLine({
  children,
  index = 0,
  className = "",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  return (
    <span className="-mb-[0.1em] -mt-[0.16em] block overflow-hidden pb-[0.14em] pt-[0.16em]">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{
          duration: 0.9,
          delay: 0.15 + index * 0.12,
          ease: [0.22, 1, 0.36, 1] as const,
        }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}
