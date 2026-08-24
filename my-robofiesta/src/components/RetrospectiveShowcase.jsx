"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import GlassCard from "@/components/GlassCard";
import { events } from "@/data/events";

export default function RetrospectiveShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    { id: "All", label: "All Highlights" },
    { id: "Pre-Events", label: "Pre-Events & Hackathon" },
    { id: "E-Games", label: "E-Sports Arena" },
    { id: "Main Events", label: "Robotics & Tech" },
    { id: "Stand-up Show", label: "Flagship Pro-Nite" },
  ];

  const filteredEvents = useMemo(() => {
    if (activeCategory === "All") {
      return events.slice(0, 9); // Show top curated 9 on home
    }
    return events.filter((e) => e.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="retrospective" className="section py-12 md:py-20 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading>2025 Event Hall of Fame</SectionHeading>
        
        <p className="mt-2 text-center text-sm md:text-base text-white/70 max-w-2xl mx-auto font-oxanium">
          Over 20+ specialized arenas where college talents competed, built, battled, and celebrated. 
          Explore the landmark events that defined RoboFiesta 2025.
        </p>

        {/* Category Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-orbitron text-xs md:text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-[var(--neon)] text-black shadow-[0_0_15px_rgba(0,255,240,0.6)] scale-105"
                  : "glass text-white/80 hover:text-white hover:border-[var(--neon)]/50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredEvents.map((event, index) => (
            <GlassCard
              key={`${event.eventName}-${index}`}
              className="p-4 flex flex-col justify-between border border-white/10 hover:border-[var(--neon)]/60 transition-all duration-300 group overflow-hidden"
            >
              <div>
                {/* Event Poster Image */}
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black/40 border border-white/10 mb-4 group-hover:scale-[1.02] transition-transform duration-300">
                  {event.image ? (
                    <Image
                      src={event.image}
                      alt={event.eventName}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-orbitron text-xs text-white/40">
                      ROBOFIESTA
                    </div>
                  )}

                  {/* Badge */}
                  <div className="absolute top-2 right-2">
                    {event.soldOut ? (
                      <span className="glass px-2.5 py-1 text-[10px] font-orbitron font-bold text-red-400 border border-red-500/50 rounded-full shadow-md bg-black/60">
                        {event.eventName === "Hack-A-Day" ? "MAXED OUT" : "SOLD OUT"}
                      </span>
                    ) : event.price ? (
                      <span className="glass px-2.5 py-1 text-[10px] font-orbitron font-bold text-yellow-300 border border-yellow-500/50 rounded-full shadow-md bg-black/60">
                        {event.price}
                      </span>
                    ) : (
                      <span className="glass px-2.5 py-1 text-[10px] font-orbitron font-bold text-[var(--neon)] border border-[var(--neon)]/40 rounded-full shadow-md bg-black/60">
                        {event.category}
                      </span>
                    )}
                  </div>
                </div>

                {/* Event Info */}
                <h3 className="font-orbitron text-lg md:text-xl font-bold text-white group-hover:text-[var(--neon)] transition-colors duration-200">
                  {event.eventName}
                </h3>

                <div className="mt-2 space-y-1 text-xs md:text-sm text-white/70 font-oxanium">
                  {event.date && (
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--neon)]">📅</span>
                      <span>{event.date}</span>
                    </div>
                  )}
                  {event.venue && (
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--neon-purple)]">📍</span>
                      <span>{event.venue}</span>
                    </div>
                  )}
                  {event.time && (
                    <div className="flex items-center gap-2 text-white/50 text-[11px]">
                      <span>⏰ {event.time}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-white/40 font-orbitron">RVITM Event Arena</span>
                <Link
                  href={`/events?search=${encodeURIComponent(event.eventName)}`}
                  className="text-[var(--neon)] hover:underline font-semibold font-orbitron flex items-center gap-1"
                >
                  Details <span>→</span>
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 glass px-8 py-3.5 border-2 border-[var(--neon)] text-white hover:bg-[var(--neon)] hover:text-black font-orbitron text-sm md:text-base font-bold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(0,255,240,0.2)]"
          >
            View Complete Catalog of 20+ Events →
          </Link>
        </div>
      </div>
    </section>
  );
}
