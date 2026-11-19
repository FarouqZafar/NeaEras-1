"use client";

import { motion, MotionConfig } from "framer-motion";

// Soft fade each time a page opens. Opacity only: a transform here would
// break the fixed and sticky parts inside the pages.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
