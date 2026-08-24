"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import StarBorder from "@/components/StarBorder";

export default function RetrospectiveHero() {
  const stats = [
    { label: "Competitions & Tracks", value: "20+", detail: "Across Tech, E-Sports & Arts" },
    { label: "Passionate Participants", value: "1,000+", detail: "Colleges Across India" },
    { label: "Flagship Pre-Events", value: "100%", detail: "Sold Out & Maxed Out" },
    { label: "Pro-Nite Extravaganza", value: "1 Mega", detail: "Comedy + DJ Night" },
  ];

  return (
    <section id="home" className="relative z-[1] overflow-hidden pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Top Badge */}
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 border border-[var(--neon)]/40 rounded-full shadow-[0_0_20px_rgba(0,255,240,0.2)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--neon)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--neon)]"></span>
            </span>
            <span className="font-orbitron text-xs md:text-sm font-semibold tracking-wider text-[var(--neon)] uppercase">
              RoboFiesta 2025 Retrospective • RVITM Bengaluru
            </span>
          </motion.div>
        </div>

        {/* Main Hero Grid */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
          {/* Left Column: Brand & Story */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="flex justify-center lg:justify-start">
              <Image
                src="/img/logo.png"
                alt="RoboFiesta 2025 Logo"
                width={500}
                height={56}
                className="h-auto w-full max-w-md lg:max-w-lg drop-shadow-[0_0_25px_rgba(0,255,240,0.3)]"
                priority
              />
            </div>

            <h2 className="mt-4 font-orbitron text-2xl md:text-4xl font-extrabold text-white leading-tight">
              Where <span className="text-[var(--neon)]">Innovation</span> Met <span className="text-[var(--neon-purple)]">Infinity</span>
            </h2>

            <p className="mt-4 text-base md:text-lg text-white/80 font-oxanium leading-relaxed">
              Hosted by <strong className="text-white">RV Institute of Technology and Management (RVITM)</strong>, 
              RoboFiesta 2025 was a high-octane celebration of AI, Robotics, Competitive Esports, 
              and Creative Excellence. We brought together visionary students, mentors, and industry pioneers 
              for two unforgettable days.
            </p>

            {/* Quick Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <StarBorder
                as="a"
                href="#retrospective"
                className="text-sm md:text-base font-bold"
                color="var(--neon)"
                speed="1.5s"
              >
                <span className="px-2 py-1">Explore 2025 Hall of Fame 🏆</span>
              </StarBorder>

              <Link
                href="/events"
                className="glass px-6 py-3 border border-white/20 hover:border-[var(--neon)]/60 text-white hover:text-[var(--neon)] font-orbitron text-sm font-semibold rounded-lg transition-all duration-300 shadow-md"
              >
                All 20+ Events
              </Link>

              <Link
                href="/team"
                className="glass px-6 py-3 border border-white/20 hover:border-[var(--neon-purple)]/60 text-white hover:text-[var(--neon-purple)] font-orbitron text-sm font-semibold rounded-lg transition-all duration-300 shadow-md"
              >
                Meet Our Team
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Heartfelt Commemorative Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-5/12"
          >
            <div className="relative glass p-6 md:p-8 border-2 border-[var(--neon)]/40 rounded-2xl shadow-[0_0_35px_rgba(0,255,240,0.25)] overflow-hidden">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-[var(--neon)]/20 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[var(--neon-purple)]/20 rounded-full blur-2xl pointer-events-none"></div>

              {/* Heart Badge */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <span className="font-orbitron text-xs font-bold uppercase tracking-widest text-[var(--neon)]">
                  Special Commemoration
                </span>
                <span className="text-2xl animate-pulse">❤️</span>
              </div>

              {/* Heartfelt Message */}
              <div className="space-y-4 font-oxanium text-sm md:text-base text-white/90">
                <h3 className="font-orbitron text-xl md:text-2xl font-bold text-white text-gradient">
                  Thank You for an Unforgettable Journey!
                </h3>
                <p className="text-justify leading-relaxed">
                  RoboFiesta 2025 has come to an end, but the memories, bonds, and innovations you created will last forever.
                </p>

                <div className="glass p-3 rounded-lg border border-[var(--neon)]/20">
                  <p className="text-xs md:text-sm text-white/80">
                    ✨ <strong className="text-[var(--neon)]">To our amazing participants:</strong> Your creativity, passion, and dedication made every competition thrilling.
                  </p>
                </div>

                <div className="glass p-3 rounded-lg border border-[var(--neon-purple)]/20">
                  <p className="text-xs md:text-sm text-white/80">
                    🛠️ <strong className="text-[var(--neon-purple)]">To our wonderful coordinators:</strong> Your tireless efforts, sleepless planning, and support brought this grand vision to life.
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <div className="text-xs font-orbitron text-white/60">RVITM Student Council</div>
                  <div className="font-orbitron text-sm font-bold text-[var(--neon)]">Until we meet again 🚀</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Metrics & Impact Bar */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="glass p-4 md:p-6 border border-white/10 rounded-xl text-center hover:border-[var(--neon)]/50 transition-colors duration-300"
            >
              <div className="font-orbitron text-2xl md:text-4xl font-extrabold text-[var(--neon)] mb-1">
                {stat.value}
              </div>
              <div className="font-orbitron text-xs md:text-sm font-bold text-white mb-1">
                {stat.label}
              </div>
              <div className="text-[11px] md:text-xs text-white/60 font-oxanium">
                {stat.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
