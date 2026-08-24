"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function PreloaderCurtain({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            if (onComplete) onComplete();
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[9999] bg-[#05060A] flex flex-col items-center justify-center p-6 select-none"
        >
          {/* Ambient center glow */}
          <div className="absolute w-72 h-72 rounded-full bg-[var(--neon)]/15 blur-3xl pointer-events-none animate-pulse"></div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center relative z-10 max-w-sm w-full"
          >
            {/* Logo Mark */}
            <div className="flex justify-center mb-6">
              <Image
                src="/img/logo.avif"
                alt="RoboFiesta"
                width={180}
                height={50}
                className="h-16 w-auto drop-shadow-[0_0_20px_rgba(0,255,240,0.5)]"
                priority
              />
            </div>

            <div className="font-orbitron text-xs font-bold tracking-widest text-[var(--neon)] uppercase mb-3">
              INITIALIZING REACTOR CORE // {Math.min(100, progress)}%
            </div>

            {/* Energy Bar */}
            <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden border border-white/10 p-[1px]">
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--neon)] via-[var(--neon-purple)] to-[var(--neon)] rounded-full shadow-[0_0_15px_rgba(0,255,240,0.8)]"
                style={{ width: `${Math.min(100, progress)}%` }}
              ></motion.div>
            </div>

            <div className="mt-4 font-oxanium text-[11px] text-white/50 tracking-wider">
              RVITM • 2025 • THE MACHINE AWAKENS
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
