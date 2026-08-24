"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import GlassCard from "@/components/GlassCard";

export default function Act1Dormant() {
  return (
    <section
      id="the-story"
      className="min-h-screen relative flex flex-col justify-center px-4 md:px-8 pl-16 md:pl-28 py-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Main Grid: Story on Left, Instagram Reel Embed on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Inspiring Real Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Story Tag */}
            <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full border border-[var(--neon)]/50 shadow-[0_0_20px_rgba(0,255,240,0.25)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--neon)] animate-ping"></span>
              <span className="font-orbitron text-xs font-bold tracking-widest text-[var(--neon)] uppercase">
                RVITM BENGALURU • THE OFFICIAL RETROSPECTIVE
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-orbitron text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.08] tracking-tight">
              Beyond <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--neon)] via-white to-[var(--neon-purple)]">
                Boundaries.
              </span>
            </h1>

            {/* Core Story Paragraph */}
            <div className="space-y-4 text-base md:text-lg text-white/80 font-oxanium leading-relaxed text-justify">
              <p>
                When we set out to build <strong className="text-white">RoboFiesta 2025</strong> at RV Institute of Technology & Management, 
                we didn’t just create an inter-college fest. We pushed far beyond inter-city and interstate limits — 
                shattering records with <strong className="text-[var(--neon)] font-bold">International Registrations</strong> and bringing together over 
                <strong className="text-yellow-300 font-bold"> 2,000+ enthusiastic participants</strong> from across the globe!
              </p>
              <p className="text-white/70">
                From overnight 24-hour hackathons running on pure coffee and ambition, to packed auditoriums roaring for stand-up comedy and high-voltage DJ nights, 
                every single competition saw 100% sold-out participation and electrifying energy.
              </p>
            </div>

            {/* Fast Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="glass p-3 rounded-xl border border-white/10 text-center">
                <div className="font-orbitron text-2xl font-black text-[var(--neon)]">2,000+</div>
                <div className="text-[11px] font-oxanium text-white/60 uppercase">Participants</div>
              </div>
              <div className="glass p-3 rounded-xl border border-white/10 text-center">
                <div className="font-orbitron text-2xl font-black text-[var(--neon-purple)]">Global</div>
                <div className="text-[11px] font-oxanium text-white/60 uppercase">International Teams</div>
              </div>
              <div className="glass p-3 rounded-xl border border-white/10 text-center">
                <div className="font-orbitron text-2xl font-black text-yellow-300">24</div>
                <div className="text-[11px] font-oxanium text-white/60 uppercase">Competitions</div>
              </div>
              <div className="glass p-3 rounded-xl border border-white/10 text-center">
                <div className="font-orbitron text-2xl font-black text-red-400">100%</div>
                <div className="text-[11px] font-oxanium text-white/60 uppercase">Sold Out</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#flagship-arenas"
                className="glass px-7 py-3.5 border-2 border-[var(--neon)] text-white hover:bg-[var(--neon)] hover:text-black font-orbitron text-xs md:text-sm font-bold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(0,255,240,0.3)] cursor-pointer"
              >
                Relive Flagship Arenas ↓
              </a>
              <Link
                href="/events"
                className="glass px-7 py-3.5 border border-white/20 text-white/80 hover:text-white hover:border-white/50 font-orbitron text-xs md:text-sm font-bold rounded-xl transition-all duration-300"
              >
                Browse All 24 Events Archive →
              </Link>
            </div>
          </motion.div>

          {/* Right: Official Instagram Reel Embed Web View */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <GlassCard className="p-4 md:p-6 border border-[var(--neon-purple)]/40 shadow-[0_0_40px_rgba(168,85,247,0.25)] relative overflow-hidden bg-black/80">
              {/* Header Label */}
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
                  <span className="font-orbitron text-xs font-bold text-white tracking-wider">
                    OFFICIAL FESTIVAL REEL
                  </span>
                </div>
                <a
                  href="https://www.instagram.com/reel/DRKNd4zCbnU/?igsi=MXF0Y3MzNTBwNmNpbg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-orbitron text-pink-400 hover:text-pink-300 flex items-center gap-1 font-bold"
                >
                  Watch on Instagram ↗
                </a>
              </div>

              {/* Instagram Reel Iframe Web View */}
              <div className="relative w-full aspect-[9/14] max-h-[520px] rounded-xl overflow-hidden border border-white/20 bg-black shadow-inner">
                <iframe
                  src="https://www.instagram.com/reel/DRKNd4zCbnU/embed"
                  title="RoboFiesta 2025 Official Reel"
                  className="w-full h-full border-0 rounded-xl"
                  allow="encrypted-media"
                  scrolling="no"
                ></iframe>
              </div>

              {/* Reel Caption / Context */}
              <div className="mt-3 text-center">
                <p className="text-xs font-oxanium text-white/70 italic">
                  "The adrenaline, the creations, and the roar of the crowds that defined RoboFiesta 2025."
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
