import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PATH_LENGTH = 42; // approximate length of the monogram stroke, for a clean dash animation

export default function LoadingScreen({ onDone, minDuration = 1900 }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const duration = reducedMotion ? 400 : minDuration;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const pct = Math.min(1, (now - start) / duration);
      // ease-out so the counter settles rather than ticking linearly to 100
      setProgress(Math.round((1 - Math.pow(1 - pct, 3)) * 100));
      if (pct < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(onDone, reducedMotion ? 100 : 550);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-ink-900 overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
        >
          {/* ambient drifting glow field */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-signal-500/25 blur-3xl animate-drift" />
            <div
              className="absolute bottom-[-4rem] right-[-2rem] h-80 w-80 rounded-full bg-signal-400/15 blur-3xl animate-drift"
              style={{ animationDelay: "-6s" }}
            />
          </div>

          <motion.div
            className="relative flex flex-col items-center gap-6"
            exit={{ y: -14, opacity: 0, transition: { duration: 0.4 } }}
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] shadow-glow">
              <svg
                width="40"
                height="40"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M8 23V9.5L16 17l8-7.5V23"
                  stroke="#7c8bff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: reducedMotion ? 0.3 : 1.3, ease: "easeInOut" }}
                />
              </svg>
            </div>

            <div className="flex flex-col items-center gap-1.5 text-center">
              <p className="font-display text-lg font-semibold tracking-tight text-white">
                Maker<span className="text-signal-400">Studio</span>
              </p>
              <p className="text-xs text-white/40">Setting up your workspace</p>
            </div>

            <div className="flex w-40 flex-col gap-2">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-signal-500 to-signal-400"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <span className="self-end font-mono text-[11px] tabular-nums text-white/35">
                {progress}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
