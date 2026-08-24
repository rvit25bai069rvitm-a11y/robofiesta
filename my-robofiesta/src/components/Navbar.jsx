"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { events } from "@/data/events";
import { InstagramIcon, YouTubeIcon } from "./SocialIcons";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef(null);
  const router = useRouter();

  const flatEvents = events;

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const filtered = flatEvents.filter((event) =>
        event.eventName.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  const handleSuggestionClick = (selectedEvent) => {
    if (!selectedEvent) return;
    setSearchQuery(selectedEvent.eventName);
    setSuggestions([]);
    router.push(`/events?search=${encodeURIComponent(selectedEvent.eventName)}`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/events?search=${encodeURIComponent(searchQuery.trim())}`);
    setSuggestions([]);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setSuggestions([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="relative z-[999]">
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 backdrop-blur-xl bg-black/85 transition-all">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 md:px-6">
          {/* Brand Logo & Tagline (Protected width) */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0 mr-4">
            <div className="relative h-9 w-9 md:h-10 md:w-10 overflow-hidden rounded-full border-2 border-[var(--neon)] group-hover:shadow-[0_0_15px_rgba(0,255,240,0.5)] transition-all flex-shrink-0">
              <Image
                src="/img/logo.png"
                alt="RoboFiesta Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-orbitron text-sm md:text-lg font-bold text-white tracking-wider whitespace-nowrap">
                ROBO<span className="text-[var(--neon)]">FIESTA</span>
              </span>
              <span className="font-oxanium text-[9px] md:text-[10px] text-white/50 whitespace-nowrap">
                RVITM • 2025 Retrospective
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-6 font-orbitron text-xs tracking-wider flex-shrink-0">
            <a href="/#the-story" className="text-white/80 hover:text-[var(--neon)] transition-colors whitespace-nowrap">
              THE STORY
            </a>
            <a href="/#global-scale" className="text-white/80 hover:text-[var(--neon)] transition-colors whitespace-nowrap">
              GLOBAL SCALE
            </a>
            <a href="/#flagship-arenas" className="text-white/80 hover:text-[var(--neon)] transition-colors whitespace-nowrap">
              FLAGSHIPS
            </a>
            <a href="/#mentors" className="text-white/80 hover:text-yellow-400 transition-colors whitespace-nowrap">
              MENTORS
            </a>
            <a href="/#partners" className="text-white/80 hover:text-[var(--neon-purple)] transition-colors whitespace-nowrap">
              PARTNERS
            </a>
            <Link
              href="/events"
              className="text-[var(--neon)] hover:underline font-bold transition-colors whitespace-nowrap px-2 py-1 rounded glass border border-[var(--neon)]/30"
            >
              ALL 24 EVENTS
            </Link>
          </div>

          {/* Right Controls: Socials + Search + Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Active Social Links */}
            <div className="hidden sm:flex items-center gap-3 px-2 border-r border-white/10 mr-1">
              <InstagramIcon />
              <YouTubeIcon />
            </div>

            {/* Search Archive Bar */}
            <div className="relative" ref={searchContainerRef}>
              <form onSubmit={handleSearch} className="flex items-center">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search 24 events..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="glass w-36 sm:w-44 md:w-52 px-3 py-1.5 pl-8 rounded-full border border-white/20 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[var(--neon)] transition-all font-oxanium bg-black/60"
                  />
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-white/40">
                    🔍
                  </span>
                </div>
              </form>

              {/* Suggestions Dropdown */}
              {suggestions.length > 0 && (
                <div className="absolute right-0 top-full mt-2 w-72 glass rounded-xl border border-white/20 overflow-hidden shadow-2xl z-50 bg-black/95">
                  <div className="p-2 text-[10px] font-orbitron text-white/40 uppercase tracking-wider border-b border-white/10">
                    Event Archive Matches:
                  </div>
                  <div className="max-h-60 overflow-y-auto">
                    {suggestions.map((item) => (
                      <button
                        key={item.eventName}
                        onClick={() => handleSuggestionClick(item)}
                        className="w-full text-left p-2.5 hover:bg-white/10 flex items-center justify-between border-b border-white/5 transition-colors cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-orbitron font-bold text-white">
                            {item.eventName}
                          </div>
                          <div className="text-[10px] font-oxanium text-white/50">
                            {item.category} • {item.date}
                          </div>
                        </div>
                        <span className="text-[10px] font-orbitron text-red-400 font-bold glass px-1.5 py-0.5 rounded border border-red-500/40">
                          ARCHIVED
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden glass p-2 rounded-lg border border-white/20 text-white hover:border-[var(--neon)] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="xl:hidden glass border-t border-white/10 px-6 py-4 space-y-3 bg-black/95">
            <a
              href="/#the-story"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-orbitron text-sm text-white/80 hover:text-[var(--neon)]"
            >
              01 • THE STORY & REEL
            </a>
            <a
              href="/#global-scale"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-orbitron text-sm text-white/80 hover:text-[var(--neon)]"
            >
              02 • GLOBAL SCALE (2000+)
            </a>
            <a
              href="/#flagship-arenas"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-orbitron text-sm text-white/80 hover:text-[var(--neon)]"
            >
              03 • 7 FLAGSHIP ARENAS
            </a>
            <a
              href="/#mentors"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-orbitron text-sm text-white/80 hover:text-yellow-400"
            >
              04 • FACULTY MENTORS
            </a>
            <a
              href="/#partners"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-orbitron text-sm text-white/80 hover:text-[var(--neon-purple)]"
            >
              05 • PARTNERS & 2026
            </a>
            <Link
              href="/events"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-orbitron text-sm text-[var(--neon)] font-bold pt-2 border-t border-white/10"
            >
              BROWSE ALL 24 EVENTS →
            </Link>
            <div className="flex items-center gap-4 pt-3 border-t border-white/10">
              <InstagramIcon />
              <YouTubeIcon />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}