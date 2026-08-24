"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";

export default function Act2Ignition() {
  const storyMilestones = [
    {
      phase: "Phase 1: The Spark",
      title: "Squid Game & Design Sprint",
      date: "13 October 2025",
      badge: "Campuses Ignited",
      description: "It began with adrenaline-pumping physical elimination challenges and rapid branding sprints that mobilized students across Bengaluru.",
      accent: "var(--neon)",
    },
    {
      phase: "Phase 2: The Marathon",
      title: "Hack-A-Day 24-Hour Hackathon",
      date: "22-23 November 2025",
      badge: "International Devs",
      description: "Coders, developers, and AI researchers worked through the night in campus labs, deploying full-stack web and autonomous AI prototypes.",
      accent: "var(--neon-purple)",
    },
    {
      phase: "Phase 3: The Climax",
      title: "Main Festival & Pro-Nite Extravaganza",
      date: "25-26 November 2025",
      badge: "2,000+ Students",
      description: "High-speed Robo Race straightaways, tactical esports LANs, hardware prototyping expos, and an auditorium-packed Stand-up & DJ night.",
      accent: "#facc15",
    },
  ];

  return (
    <section
      id="global-scale"
      className="min-h-screen relative py-24 px-4 md:px-8 pl-16 md:pl-28 flex flex-col justify-center"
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
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full border border-[var(--neon)]/40 mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--neon)] animate-pulse"></span>
            <span className="font-orbitron text-xs font-bold tracking-widest text-[var(--neon)] uppercase">
              CHAPTER II • THE SCALE // BEYOND BOUNDARIES
            </span>
          </div>

          <h2 className="font-orbitron text-3xl md:text-6xl font-black text-white leading-tight">
            Not Just Inter-College. <br />
            <span className="text-[var(--neon)]">An International Phenomenon.</span>
          </h2>
          <p className="mt-3 text-base md:text-lg text-white/80 font-oxanium max-w-3xl leading-relaxed">
            What started as a campus initiative transformed into a nationwide and international movement. 
            Students from premier engineering institutes, diverse cities, neighboring states, and international colleges registered to compete for glory at RVITM Bengaluru.
          </p>
        </motion.div>

        {/* Global Scale Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {storyMilestones.map((milestone, index) => (
            <motion.div
              key={milestone.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <GlassCard className="p-7 border border-white/10 hover:border-[var(--neon)]/60 transition-all duration-500 shadow-xl flex flex-col justify-between h-full group bg-black/70">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-orbitron font-bold text-white/50 uppercase">
                      {milestone.phase}
                    </span>
                    <span className="glass px-2.5 py-0.5 rounded-full text-[10px] font-orbitron font-bold text-[var(--neon)] border border-[var(--neon)]/40 bg-black/80">
                      {milestone.badge}
                    </span>
                  </div>

                  <h3 className="font-orbitron text-xl font-bold text-white group-hover:text-[var(--neon)] transition-colors">
                    {milestone.title}
                  </h3>

                  <p className="text-xs font-oxanium text-[var(--neon-purple)] font-semibold mt-1">
                    📅 {milestone.date}
                  </p>

                  <p className="mt-4 font-oxanium text-sm text-white/80 leading-relaxed text-justify">
                    {milestone.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-orbitron text-white/40">
                  <span>RVITM FESTIVAL LOG</span>
                  <span className="text-[var(--neon)]">⚡ CONCLUDED</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* The Authentic Community Manifesto */}
        <div className="glass p-8 rounded-2xl border border-[var(--neon)]/30 max-w-4xl mx-auto text-center bg-black/80 shadow-[0_0_30px_rgba(0,255,240,0.15)]">
          <h4 className="font-orbitron text-lg md:text-xl font-bold text-white mb-2">
            "2,000+ Innovators. One Unstoppable Arena."
          </h4>
          <p className="font-oxanium text-sm md:text-base text-white/80 leading-relaxed">
            Every ticket sold out, every lab packed to maximum capacity, and friendships forged across code, circuits, and competition. 
            RoboFiesta 2025 demonstrated the immense creative power of student engineering leadership.
          </p>
        </div>
      </div>
    </section>
  );
}
