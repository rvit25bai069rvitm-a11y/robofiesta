"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function TimelineSpine() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [currentPercent, setCurrentPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setCurrentPercent(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  const chapters = [
    { id: 1, label: "01", name: "The Story & Reel", target: "#the-story" },
    { id: 2, label: "02", name: "Global Scale (2000+)", target: "#global-scale" },
    { id: 3, label: "03", name: "7 Flagship Arenas", target: "#flagship-arenas" },
    { id: 4, label: "04", name: "Faculty Mentors", target: "#mentors" },
    { id: 5, label: "05", name: "2026 Finale", target: "#partners" },
  ];

  return (
    <>
      {/* Desktop Centered/Left Guided Rail */}
      <div className="fixed left-4 md:left-8 top-0 bottom-0 z-40 pointer-events-none flex flex-col items-center justify-between py-16">
        {/* Top Spine Header Metric */}
        <div className="glass px-2.5 py-1 rounded-full border border-[var(--neon)]/30 text-[9px] font-orbitron font-bold text-[var(--neon)] tracking-widest uppercase shadow-[0_0_10px_rgba(0,255,240,0.2)]">
          {currentPercent}% STORY
        </div>

        {/* The Track */}
        <div className="relative w-[2px] flex-grow my-4 bg-white/10 rounded-full overflow-hidden">
          {/* Active Glowing Fill */}
          <motion.div
            className="absolute top-0 left-0 right-0 bg-gradient-to-b from-[var(--neon)] via-[var(--neon-purple)] to-yellow-400 origin-top shadow-[0_0_15px_rgba(0,255,240,0.8)]"
            style={{ scaleY, height: "100%" }}
          />
        </div>

        {/* Docked Chapter Nodes */}
        <div className="flex flex-col gap-6 pointer-events-auto">
          {chapters.map((chapter) => {
            const isPassed = currentPercent >= (chapter.id - 1) * 22;
            return (
              <a
                key={chapter.id}
                href={chapter.target}
                className="group flex items-center gap-2.5 transition-transform duration-200 hover:scale-110"
                title={`${chapter.label}: ${chapter.name}`}
              >
                <div
                  className={`w-3 h-3 rounded-full border transition-all duration-300 ${
                    isPassed
                      ? "bg-[var(--neon)] border-[var(--neon)] shadow-[0_0_10px_var(--neon)]"
                      : "bg-black/60 border-white/30 group-hover:border-white"
                  }`}
                />
                <span className="hidden xl:inline-block font-orbitron text-[10px] text-white/50 group-hover:text-white transition-colors uppercase whitespace-nowrap bg-black/70 px-2 py-0.5 rounded border border-white/10">
                  {chapter.label} • {chapter.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
