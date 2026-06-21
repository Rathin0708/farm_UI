"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

/**
 * Cinematic preloader — brand reveal with progress bar and curtain exit.
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      return;
    }

    let frame: number;
    const start = performance.now();
    const duration = 2200;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);

      if (elapsed < duration) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 400);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-forest-950"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <p className="font-display text-xs tracking-[0.4em] text-accent uppercase">
              {SITE.name}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-sand-100 md:text-4xl">
              {SITE.tagline}
            </h2>
          </motion.div>

          <div className="absolute bottom-16 left-1/2 w-48 -translate-x-1/2">
            <div className="h-px w-full overflow-hidden bg-sand-400/20">
              <motion.div
                className="h-full origin-left bg-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 text-center font-mono text-[10px] tracking-widest text-sand-500">
              {Math.round(progress)}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
