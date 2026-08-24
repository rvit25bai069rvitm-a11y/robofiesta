"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import GlassCard from "@/components/GlassCard";

export default function Act5AlliesFinale() {
  const sponsors = [
    {
      name: "Raja Skoda",
      category: "Title Automobile Partner",
      image: "/img/RAJA SKODA.pdf (200 x 40 px).png",
      scale: "scale-100",
    },
    {
      name: "Networkers Home",
      category: "Exclusive Cloud & Networking Partner",
      image: "/img/new.png",
      scale: "scale-95",
    },
    {
      name: "Monster Energy",
      category: "Official Energy Drink Partner",
      image: "/img/sec.png",
      scale: "scale-90",
    },
  ];

  return (
    <section
      id="partners"
      className="min-h-screen relative py-24 px-4 md:px-8 pl-16 md:pl-28 flex flex-col justify-between"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Stage Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full border border-purple-500/40 mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--neon-purple)] animate-pulse"></span>
            <span className="font-orbitron text-xs font-bold tracking-widest text-[var(--neon-purple)] uppercase">
              CHAPTER V • THE ALLIES & FINALE // PARTNERS & FUTURE
            </span>
          </div>

          <h2 className="font-orbitron text-3xl md:text-6xl font-black text-white leading-tight">
            The <span className="text-[var(--neon-purple)]">Allies</span> Who Powered Us.
          </h2>
          <p className="mt-2 text-base md:text-lg text-white/70 font-oxanium">
            Honoring our visionary industry partners who fueled the arena and power grid of RoboFiesta 2025.
          </p>
        </motion.div>

        {/* Sponsor Constellation Grid - Photos / Logos Only */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {sponsors.map((sponsor, index) => (
            <motion.div
              key={sponsor.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <GlassCard className="p-8 border border-white/10 hover:border-[var(--neon-purple)]/60 transition-all duration-500 shadow-2xl group flex items-center justify-center min-h-[190px] relative overflow-hidden bg-black/60">
                <div className="absolute top-3 left-4 text-[10px] font-orbitron font-semibold text-white/40 tracking-wider uppercase">
                  {sponsor.category}
                </div>

                <div className="relative w-full h-24 flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-500">
                  <Image
                    src={sponsor.image}
                    alt={sponsor.name}
                    fill
                    className={`object-contain ${sponsor.scale} filter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:drop-shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all`}
                  />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* ================= ROBOFIESTA 2026 GRAND PROMISE CARD ================= */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="relative mt-8"
        >
          <div className="glass p-8 md:p-14 rounded-3xl border-2 border-[var(--neon)]/60 shadow-[0_0_80px_rgba(0,255,240,0.35)] relative overflow-hidden bg-black/90 text-center">
            {/* Background Cyber Glow */}
            <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[var(--neon)]/15 blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-[var(--neon-purple)]/20 blur-3xl pointer-events-none"></div>

            {/* Glowing Tag */}
            <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full border border-[var(--neon)] mb-6 shadow-[0_0_20px_rgba(0,255,240,0.4)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--neon)] animate-ping"></span>
              <span className="font-orbitron text-xs md:text-sm font-black tracking-widest text-[var(--neon)] uppercase">
                ⚡ 2025 LEGACY • THE NEXT EVOLUTION AWAKENS
              </span>
            </div>

            {/* Main Headline */}
            <h3 className="font-orbitron text-3xl md:text-6xl font-black text-white leading-tight uppercase">
              RoboFiesta <span className="text-[var(--neon)]">2026</span>
            </h3>
            
            <p className="mt-3 font-orbitron text-xl md:text-3xl font-extrabold text-[var(--neon-purple)] tracking-wide">
              Upcoming with More Energy & Enthusiasm!
            </p>

            <p className="mt-6 text-base md:text-lg text-white/80 font-oxanium max-w-3xl mx-auto leading-relaxed">
              RoboFiesta 2025 has concluded, setting a legendary benchmark of creativity, sold-out arenas, and engineering excellence. 
              Get ready as <strong className="text-white">RVITM</strong> returns in 2026 with 10x more energy, massive prize pools, next-generation robotic combat arenas, and unforgettable national celebrations!
            </p>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/events"
                className="glass px-8 py-4 border-2 border-[var(--neon)] text-white hover:bg-[var(--neon)] hover:text-black font-orbitron text-sm md:text-base font-bold rounded-xl transition-all duration-300 shadow-[0_0_25px_rgba(0,255,240,0.3)]"
              >
                Relive 2025 Memories →
              </Link>
              <a
                href="#the-story"
                className="glass px-8 py-4 border border-white/20 text-white/80 hover:text-white hover:border-white/50 font-orbitron text-sm md:text-base font-bold rounded-xl transition-all duration-300"
              >
                Replay Story & Reel ↑
              </a>
            </div>

            {/* Live Status Spine Anchor */}
            <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs font-orbitron text-white/50 gap-4">
              <div>
                ORGANIZED BY <span className="text-white font-bold">RV INSTITUTE OF TECHNOLOGY & MANAGEMENT</span>
              </div>
              <div className="text-[var(--neon)] font-bold">
                ROBOFIESTA 2026 // GET READY FOR MORE ENERGY
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Branding Bar */}
      <footer className="max-w-7xl mx-auto w-full pt-16 text-center text-xs font-orbitron text-white/40 border-t border-white/10 mt-16">
        <p>© 2025–2026 RoboFiesta • RVITM Bengaluru. All Systems Nominal.</p>
      </footer>
    </section>
  );
}
