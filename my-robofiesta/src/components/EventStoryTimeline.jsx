"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import GlassCard from "@/components/GlassCard";
import StarBorder from "@/components/StarBorder";

export default function EventStoryTimeline() {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  const chapters = [
    {
      id: "pre-events",
      tag: "PHASE 01 • THE GENESIS",
      date: "13 October 2025",
      title: "The Spark: Squid Game & Logo Design",
      subtitle: "Where the hype ignited with instant sold-out registrations!",
      summary:
        "The festival began with high-energy pre-events that took campus by storm. Hundreds of students flooded the Student Interaction Area and Computer Labs for mind-bending physical challenges and high-speed creative branding.",
      badge: "100% SOLD OUT",
      highlights: [
        {
          name: "Squid Game",
          venue: "Student Interaction Area",
          type: "Physical & Logic Elimination",
          status: "SOLD OUT in Record Time",
          image: "/img/squidgames.png",
          story:
            "A heart-pounding recreation of tactical elimination games. Over 100+ participants tested their nerves, agility, and quick thinking in front of roaring crowds.",
        },
        {
          name: "Logo Design",
          venue: "Lab 1",
          type: "Digital Branding Sprint",
          status: "PACKED LABS",
          image: "/img/logo design.png",
          story:
            "Creative designers went head-to-head in a fast-paced sprint to craft the ultimate cybernetic visual identities against tight deadlines.",
        },
      ],
      leads: [
        { name: "Ayush Kumar", role: "Events Head" },
        { name: "Prarthana Nagol", role: "Events Head" },
        { name: "Yashash Mathur", role: "Design Head" },
      ],
    },
    {
      id: "hackathon",
      tag: "PHASE 02 • THE 24H SPRINT",
      date: "22-23 November 2025",
      title: "Hack-A-Day: 24 Hours of Pure Code & Caffeine",
      subtitle: "Overnight coding marathon that maxed out capacity across Bengaluru.",
      summary:
        "Developers from colleges across the city gathered for a 24-hour overnight sprint. Under the glow of neon monitors and endless coffee, teams built full-stack solutions, generative AI models, and real-world web prototypes.",
      badge: "MAXED OUT (24H)",
      highlights: [
        {
          name: "Hack-A-Day (HAD)",
          venue: "RVITM Campus Labs",
          type: "24-Hour National Hackathon",
          status: "MAXED OUT CAPACITY",
          image: "/img/had.png",
          story:
            "24 hours of non-stop innovation. From zero to deployed projects with industry mentors Dr. Rao and Karan Patel mentoring teams at 3:00 AM.",
        },
      ],
      leads: [
        { name: "Priaansh Gupta", role: "Technical Head" },
        { name: "Aarya S", role: "Technical Head" },
        { name: "Shivam", role: "Website Head" },
      ],
    },
    {
      id: "day1",
      tag: "PHASE 03 • DAY 1 SHOWDOWN",
      date: "25 November 2025",
      title: "Battlegrounds, Hardware & The Epic Pro-Nite",
      subtitle: "Esports roar, robot circuits ignite, and comedy takes the main stage.",
      summary:
        "Day 1 unleashed intense competitive esports in the seminar halls, deep hardware engineering in the labs, and culminated in the star-studded Stand-up Comedy Show & DJ Concert.",
      badge: "HISTORIC DAY 1",
      highlights: [
        {
          name: "Stand-up Show + DJ Night",
          venue: "RVITM Main Auditorium",
          type: "Pro-Nite Grand Celebration",
          status: "FULL AUDITORIUM",
          image: "/img/comedy.png",
          story:
            "Packed to the brim! Side-splitting stand-up comedy followed by a high-energy DJ concert with free Monster Energy drinks for all attendees.",
        },
        {
          name: "BGMI & Clash Royale",
          venue: "MCA Seminar Hall",
          type: "E-Sports Arenas",
          status: "SOLD OUT ARENAS",
          image: "/img/bgmi.png",
          story:
            "Clutch plays, screaming crowds, and live big-screen casting as mobile squads fought for campus championship glory.",
        },
        {
          name: "Circuitrix & Project Expo",
          venue: "Labs 1 & 2",
          type: "Hardware & Inventions",
          status: "INNOVATION HUB",
          image: "/img/circuitrix.png",
          story:
            "Hardware enthusiasts soldered, breadboarded, and exhibited working electronic prototypes judged by industry veterans.",
        },
        {
          name: "Capture The Flag & Code Battle",
          venue: "Labs 1 & 3",
          type: "Cybersecurity & Algorithmic",
          status: "SOLD OUT",
          image: "/img/ctf.png",
          story:
            "Ethical hackers broke cryptography challenges while competitive coders solved algorithmic puzzles at lightning speed.",
        },
      ],
      leads: [
        { name: "Rishi Chaudhari", role: "Fest Head" },
        { name: "Puneet Dixit", role: "Finance Head" },
        { name: "Darshana Sethia", role: "Speakers Head" },
        { name: "Saiyam Jain", role: "Media Head" },
      ],
    },
    {
      id: "day2",
      tag: "PHASE 04 • DAY 2 CLIMAX",
      date: "26 November 2025",
      title: "Robo Race, Tactical Wars & Grand Finale",
      subtitle: "Autonomous speedsters, tactical LAN tournaments, and strategic auctions.",
      summary:
        "The grand finale saw the Ground Floor Lobby turned into a high-speed robotics racetrack, tactical FPS LAN arenas, and intense entrepreneurial sales pitches.",
      badge: "THE GRAND FINALE",
      highlights: [
        {
          name: "Robo Race",
          venue: "Ground Floor Lobby",
          type: "Robotics Speed Battle",
          status: "FLAGSHIP SHOWDOWN",
          image: "/img/roborace.png",
          story:
            "Autonomous and remote-controlled bots sped across challenging terrain, hairpin turns, and obstacles with spectators cheering from every floor balcony.",
        },
        {
          name: "Valorant, FIFA & Free Fire",
          venue: "Lab 3 & MCA Sem Hall",
          type: "Tactical LAN Tournament",
          status: "CHAMPIONSHIP SIGHTS",
          image: "/img/valo.png",
          story:
            "High-refresh gaming rigs, overtime clutches, and strategic esports mastery pushing players to the absolute limit.",
        },
        {
          name: "IPL Auction & Pitch In The Box",
          venue: "Auditorium & 6th Floor",
          type: "Business & Strategy",
          status: "SOLD OUT ARENAS",
          image: "/img/ipl.png",
          story:
            "Students managed virtual crores in player bidding wars and pitched real tech startup solutions to venture panels.",
        },
        {
          name: "Great Tech Quest & Anime Quiz",
          venue: "Campus-Wide",
          type: "Mystery & Fandom",
          status: "FAN FAVORITE",
          image: "/img/great tech quest.png",
          story:
            "Geocached tech clues scattered across campus floors and deep pop-culture anime lore trivia battles.",
        },
      ],
      leads: [
        { name: "Tanisha M", role: "PR Head" },
        { name: "Meghana Vastrad", role: "Decor Head" },
        { name: "Chandan K V", role: "Logistics Head" },
        { name: "Manaswini TP", role: "Design Head" },
      ],
    },
  ];

  const currentChapter = chapters[activeChapterIndex];

  return (
    <section id="story-timeline" className="section py-16 md:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading>The RoboFiesta Chronicle</SectionHeading>

        <p className="mt-2 text-center text-sm md:text-base text-white/70 max-w-3xl mx-auto font-oxanium">
          From the initial spark of pre-events to the roaring 24-hour hackathon, electric esports arenas, 
          and pro-nite celebrations — experience the complete chronological journey of RoboFiesta 2025.
        </p>

        {/* Interactive Timeline Stepper Buttons */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
          {chapters.map((chapter, idx) => (
            <button
              key={chapter.id}
              onClick={() => setActiveChapterIndex(idx)}
              className={`p-4 rounded-xl border text-left transition-all duration-300 relative overflow-hidden ${
                activeChapterIndex === idx
                  ? "glass border-[var(--neon)] bg-[var(--neon)]/10 shadow-[0_0_20px_rgba(0,255,240,0.3)] scale-[1.02]"
                  : "glass border-white/10 opacity-70 hover:opacity-100 hover:border-white/30"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-orbitron text-[10px] uppercase font-bold text-[var(--neon)]">
                  {chapter.tag.split("•")[0]}
                </span>
                <span className="text-[10px] font-orbitron font-semibold text-white/60">
                  {chapter.date.split(" ")[0]} {chapter.date.split(" ")[1]}
                </span>
              </div>
              <h4 className="font-orbitron text-xs md:text-sm font-bold text-white line-clamp-1">
                {chapter.title.split(":")[0]}
              </h4>
              {activeChapterIndex === idx && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--neon)] to-[var(--neon-purple)]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Active Chapter Details */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentChapter.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="glass p-6 md:p-10 border border-[var(--neon)]/30 rounded-2xl shadow-[0_0_30px_rgba(0,255,240,0.15)]"
            >
              {/* Header Box */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-orbitron text-xs font-bold text-[var(--neon)] uppercase tracking-wider bg-[var(--neon)]/10 px-3 py-1 rounded-full border border-[var(--neon)]/30">
                      {currentChapter.tag}
                    </span>
                    <span className="text-sm text-white/60 font-orbitron">
                      📅 {currentChapter.date}
                    </span>
                  </div>
                  <h3 className="font-orbitron text-2xl md:text-4xl font-extrabold text-white">
                    {currentChapter.title}
                  </h3>
                  <p className="text-sm md:text-base text-[var(--neon-purple)] font-medium font-oxanium mt-1">
                    {currentChapter.subtitle}
                  </p>
                </div>

                <div className="flex-shrink-0">
                  <span className="inline-block glass px-4 py-2 text-xs font-orbitron font-bold text-yellow-300 border border-yellow-400/50 rounded-lg shadow-[0_0_15px_rgba(250,204,21,0.2)]">
                    ⚡ {currentChapter.badge}
                  </span>
                </div>
              </div>

              {/* Story Summary Paragraph */}
              <p className="text-base md:text-lg text-white/90 font-oxanium leading-relaxed text-justify mb-8">
                {currentChapter.summary}
              </p>

              {/* Event Cards Grid for this chapter */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {currentChapter.highlights.map((item, i) => (
                  <GlassCard
                    key={`${item.name}-${i}`}
                    className="p-5 border border-white/10 hover:border-[var(--neon)]/50 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Image */}
                      {item.image && (
                        <div className="relative aspect-video w-full overflow-hidden rounded-lg mb-4 bg-black/40 border border-white/10">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                          <div className="absolute top-2 right-2">
                            <span className="glass px-2.5 py-1 text-[10px] font-orbitron font-bold text-[var(--neon)] border border-[var(--neon)]/40 rounded-full bg-black/70">
                              {item.status}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-orbitron text-lg font-bold text-white">
                          {item.name}
                        </h4>
                        <span className="text-xs text-[var(--neon-purple)] font-oxanium">
                          📍 {item.venue}
                        </span>
                      </div>

                      <div className="text-xs text-[var(--neon)] font-semibold font-orbitron mb-2">
                        {item.type}
                      </div>

                      <p className="text-xs md:text-sm text-white/80 font-oxanium leading-relaxed">
                        {item.story}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-orbitron">
                      <span className="text-white/40">RVITM Event Track</span>
                      <Link
                        href={`/events?search=${encodeURIComponent(item.name)}`}
                        className="text-[var(--neon)] hover:underline font-bold"
                      >
                        Explore Event →
                      </Link>
                    </div>
                  </GlassCard>
                ))}
              </div>

              {/* Event Heads & Leadership for this stage */}
              <div className="mt-10 pt-6 border-t border-white/10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="text-xs font-orbitron text-white/60 uppercase tracking-wider">
                    Stage Leadership & Event Heads:
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {currentChapter.leads.map((lead) => (
                      <div
                        key={lead.name}
                        className="glass px-3 py-1.5 rounded-full border border-[var(--neon-purple)]/40 flex items-center gap-2 text-xs"
                      >
                        <span className="font-bold text-white font-orbitron">{lead.name}</span>
                        <span className="text-[var(--neon-purple)] font-oxanium text-[11px]">• {lead.role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* View Full Team Link */}
        <div className="mt-12 text-center">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 glass px-8 py-3.5 border border-white/20 hover:border-[var(--neon)] text-white hover:text-[var(--neon)] font-orbitron text-sm md:text-base font-bold rounded-xl transition-all duration-300 shadow-md"
          >
            Meet the Full Team of 14 Heads & 50+ Coordinators →
          </Link>
        </div>
      </div>
    </section>
  );
}
