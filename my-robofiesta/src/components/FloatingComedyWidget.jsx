"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function FloatingComedyWidget() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* 🌟 COLLAPSED BADGE */}
      {!isExpanded && (
        <div
          onClick={() => setIsExpanded(true)}
          className="fixed bottom-6 right-6 z-50 cursor-pointer group animate-fade-in"
        >
          <div className="relative">
            {/* Glow Aura */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 rounded-full blur-md opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse"></div>

            {/* Main Badge */}
            <div className="relative flex items-center gap-3 glass px-4 py-2.5 rounded-full border border-purple-500/50 hover:border-yellow-400 transition-all duration-300 shadow-2xl bg-black/80">
              <div className="relative w-8 h-8 rounded-full overflow-hidden border border-yellow-400/80">
                <Image
                  src="/img/comedy.png"
                  alt="Pro-Nite Grand Finale"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col">
                <span className="font-orbitron font-bold text-xs text-white flex items-center gap-1.5">
                  Pro-Nite Grand Finale
                  <span className="inline-block w-2 h-2 rounded-full bg-red-400 animate-ping"></span>
                </span>
                <span className="text-[10px] font-oxanium text-red-400 font-bold">
                  100% SOLD OUT • CONCLUDED
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🚀 EXPANDED CARD */}
      {isExpanded && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-up max-w-sm w-full mx-4 sm:mx-0">
          <div className="relative">
            {/* Ambient Background Glow */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 rounded-2xl blur-lg opacity-60 animate-tilt"></div>

            {/* Card Content */}
            <div className="relative glass rounded-xl border border-purple-500/60 p-4 shadow-2xl bg-black/90 backdrop-blur-xl">
              {/* Close Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(false);
                }}
                className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all text-xs"
              >
                ✕
              </button>

              {/* Poster Thumbnail */}
              <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-white/20 mb-3">
                <Image
                  src="/img/comedy.png"
                  alt="Stand-up Show & DJ Night"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 left-2 glass px-2 py-0.5 rounded text-[9px] font-orbitron font-bold text-red-400 border border-red-500/50 bg-black/70">
                  SOLD OUT ARCHIVE
                </div>
              </div>

              {/* Event Info */}
              <div>
                <h4 className="font-orbitron font-bold text-sm text-white">
                  Stand-up Show & DJ Night
                </h4>
                <p className="text-[11px] font-oxanium text-white/70 mt-1">
                  The monumental pro-nite grand finale that sold out the RVITM Main Auditorium.
                </p>

                <div className="mt-2.5 flex items-center justify-between text-[11px] font-orbitron text-white/60 border-t border-white/10 pt-2">
                  <span>📅 25 Nov 2025</span>
                  <span className="text-red-400 font-bold">100% SOLD OUT</span>
                </div>

                {/* Archive Button */}
                <Link
                  href="/events?search=Stand-up"
                  className="block w-full mt-3 glass py-2 text-center font-orbitron font-extrabold text-xs text-[var(--neon)] hover:bg-[var(--neon)] hover:text-black border border-[var(--neon)]/50 rounded-lg transition-all"
                  onClick={() => setIsExpanded(false)}
                >
                  View Event Photo Archive →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
