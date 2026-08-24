"use client";

import { useState, useEffect, useRef } from "react";

export default function AutoScrollController() {
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [speed, setSpeed] = useState(1.5); // pixels per frame
  const animationRef = useRef(null);

  const startAutoScroll = () => {
    setIsAutoScrolling(true);
  };

  const stopAutoScroll = () => {
    setIsAutoScrolling(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  useEffect(() => {
    if (!isAutoScrolling) return;

    const scrollLoop = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY || window.pageYOffset;

      if (currentScroll >= maxScroll - 2) {
        setIsAutoScrolling(false);
        return;
      }

      window.scrollBy({ top: speed, behavior: "instant" });
      animationRef.current = requestAnimationFrame(scrollLoop);
    };

    animationRef.current = requestAnimationFrame(scrollLoop);

    const handleUserScroll = (e) => {
      // Allow manual scroll without abruptly killing auto scroll unless wheel is strong
    };

    window.addEventListener("wheel", handleUserScroll, { passive: true });
    window.addEventListener("touchmove", handleUserScroll, { passive: true });

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("wheel", handleUserScroll);
      window.removeEventListener("touchmove", handleUserScroll);
    };
  }, [isAutoScrolling, speed]);

  return (
    <div className="fixed bottom-6 left-6 md:left-28 z-50 flex items-center gap-2">
      <button
        onClick={() => (isAutoScrolling ? stopAutoScroll() : startAutoScroll())}
        className={`glass px-4 py-2.5 rounded-full border text-xs font-orbitron font-bold tracking-wider flex items-center gap-2.5 transition-all duration-300 shadow-xl ${
          isAutoScrolling
            ? "border-yellow-400 bg-yellow-400/20 text-yellow-300 shadow-[0_0_20px_rgba(250,204,21,0.4)] animate-pulse"
            : "border-[var(--neon)]/40 hover:border-[var(--neon)] text-white hover:text-[var(--neon)] shadow-[0_0_15px_rgba(0,255,240,0.2)]"
        }`}
      >
        <span className="text-sm">
          {isAutoScrolling ? "⏸" : "▶"}
        </span>
        <span>
          {isAutoScrolling ? "CINEMA AUTO-PLAYING..." : "AUTO-SCROLL 3D FILM"}
        </span>
      </button>

      {isAutoScrolling && (
        <div className="glass px-2.5 py-1 rounded-full border border-white/20 flex items-center gap-1 text-[10px] font-orbitron text-white/70">
          <button
            onClick={() => setSpeed(1)}
            className={`px-1.5 py-0.5 rounded ${speed === 1 ? 'bg-[var(--neon)] text-black font-bold' : 'hover:text-white'}`}
          >
            1x
          </button>
          <button
            onClick={() => setSpeed(2)}
            className={`px-1.5 py-0.5 rounded ${speed === 2 ? 'bg-[var(--neon)] text-black font-bold' : 'hover:text-white'}`}
          >
            2x
          </button>
          <button
            onClick={() => setSpeed(4)}
            className={`px-1.5 py-0.5 rounded ${speed === 4 ? 'bg-[var(--neon)] text-black font-bold' : 'hover:text-white'}`}
          >
            4x
          </button>
        </div>
      )}
    </div>
  );
}
