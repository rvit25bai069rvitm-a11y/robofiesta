"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import GlassCard from "@/components/GlassCard";
import ImageLightbox from "@/components/ImageLightbox";

export default function Act3Arena() {
  // Top 7 Flagship events starting from Hackathon, then Squid Game, then main events chronologically
  const featuredReel = [
    {
      name: "Hack-A-Day (HAD)",
      tagline: "24 Hours of continuous coffee, code, and breakthroughs",
      category: "National Hackathon",
      date: "22-23 Nov 2025 • 7:00 pm",
      venue: "Bengaluru Campus Labs",
      image: "/img/had.png",
      photos: [
        "/assests/hack.jpg",
        "/assests/hack2.jpg",
        "/assests/hack3.jpg",
        "/assests/hack4.jpg",
        "/assests/hack5.jpg"
      ],
      status: "MAXED OUT CAPACITY",
      accent: "var(--neon-purple)",
      description: "Overnight 24-hour coding marathon where developer teams engineered full-stack web applications, AI models, and real-world software solutions from zero to deployment.",
      isFlagship: true,
    },
    {
      name: "Squid Game",
      tagline: "Heart-pounding physical & logic elimination battles",
      category: "Pre-Events",
      date: "13 Oct 2025 • 9:00 am",
      venue: "Student Interaction Area",
      image: "/img/squidgames.png",
      photos: [
        "/assests/squid game 1.JPG",
        "/assests/sg2.JPG",
        "/assests/sg3.JPG",
        "/assests/sg4.JPG"
      ],
      status: "INSTANT SELLOUT",
      accent: "#ef4444",
      description: "The opening spark that mobilized the entire college with thrilling agility tests, tactical elimination games, and high-energy crowd cheers.",
      isFlagship: true,
    },
    {
      name: "Save The Egg",
      tagline: "Gravity-defying structural engineering challenge",
      category: "Main Events",
      date: "25 Nov 2025 • 11:00 am",
      venue: "Drawing Room",
      image: "/img/save-the-egg.png",
      photos: [
        "/assests/egg1.JPG",
        "/assests/egg2.JPG",
        "/assests/egg3.JPG",
        "/assests/egg4.jpg",
        "/assests/egg5.JPG",
        "/assests/egg6.JPG"
      ],
      status: "FLAGSHIP CHALLENGE",
      accent: "var(--neon)",
      description: "Creative physics and structural shock-absorption contraptions engineered to survive multi-story drops without cracking.",
      isFlagship: true,
    },
    {
      name: "Stand-up Show & DJ Night",
      tagline: "The mega pro-nite celebration of comedy and music",
      category: "Pro-Nite Grand Finale",
      date: "25 Nov 2025 • 5:30 pm",
      venue: "RVITM Main Auditorium",
      image: "/img/comedy.png",
      photos: [
        "/assests/su1.jpg",
        "/assests/su2.JPG",
        "/assests/dj.JPG",
        "/assests/dj2.JPG",
        "/assests/dj3.JPG",
        "/assests/dj4.JPG"
      ],
      status: "SOLD OUT AUDITORIUM",
      accent: "#facc15",
      description: "Packed auditorium featuring side-splitting stand-up comedy followed by an electrifying DJ concert powered with free Monster Energy drinks.",
      isFlagship: true,
    },
    {
      name: "IPL Auction",
      tagline: "Strategic bidding empires and valuation battleground",
      category: "Strategy & Business",
      date: "26 Nov 2025 • 9:00 am",
      venue: "Auditorium",
      image: "/img/ipl.png",
      photos: [
        "/assests/ipl.JPG",
        "/assests/ipl2.JPG",
        "/assests/ip3.JPG",
        "/assests/ipl4.JPG",
        "/assests/ipl5.JPG"
      ],
      status: "HIGH-STAKES ARENA",
      accent: "#facc15",
      description: "Franchise managers commanded virtual crores in player auctions while visionary founders pitched business models to veteran judges.",
      isFlagship: true,
    },
    {
      name: "Robo Race",
      tagline: "Where speed meets autonomous machine reflexes",
      category: "Robotics Arena",
      date: "26 Nov 2025 • 9:30 am",
      venue: "Ground Floor Lobby",
      image: "/img/roborace.png",
      photos: [
        "/assests/rr1.JPG",
        "/assests/rr2.jpg",
        "/assests/rr3.JPG",
        "/assests/rr4.JPG"
      ],
      status: "FLAGSHIP SPEEDWAY",
      accent: "var(--neon)",
      description: "Custom-engineered robotic speedsters conquered high-speed straightaways, hairpin obstacle turns, and elevated ramps with roaring crowds lining the balconies.",
      isFlagship: true,
    },
    {
      name: "Treasure Hunt & Quest",
      tagline: "Campus-wide puzzle hunting and geocached mysteries",
      category: "Main Events",
      date: "26 Nov 2025 • 11:00 am",
      venue: "Campus Grounds",
      image: "/img/treasurehunt.png",
      photos: [
        "/assests/th1.jpg",
        "/assests/th3.JPG",
        "/assests/th5.jpg"
      ],
      status: "CAMPUS EXPEDITION",
      accent: "var(--neon)",
      description: "Teams deciphered cryptographic clues and hidden beacons scattered across campus floors to claim victory.",
      isFlagship: true,
    }
  ];

  // Prize Distribution Ceremony Slides
  const prizeCeremonyPhotos = [
    {
      image: "/assests/winner.JPG",
      title: "Grand Championship Podium & Trophy Lift",
      description: "Celebrating our triumphant national champions holding the prestigious RoboFiesta 2025 victory cup.",
    },
    {
      image: "/assests/winner2.JPG",
      title: "Hackathon & Engineering Laureates",
      description: "Honoring the coding squads and hardware innovators who engineered groundbreaking solutions under the clock.",
    },
    {
      image: "/assests/winner3.JPG",
      title: "Robotics Speedway Champions",
      description: "Recognizing the robotics speedsters and circuit wizards who dominated high-stakes arena tracks.",
    },
    {
      image: "/assests/winner4.JPG",
      title: "Esports & Strategy Victorious Teams",
      description: "Awarding the top tactical battleground squads and business bidding masters with cash prizes and medals.",
    },
    {
      image: "/assests/124A9872.JPG",
      title: "RVITM Overall Fest Trophy & Honors",
      description: "The grand assembly of coordinators, participants, and faculty marking the pinnacle of RoboFiesta 2025.",
    },
  ];

  // Carousel state
  const [currentSlide, setCurrentSlide] = useState(0);

  // Hover state map for events
  const [hoveredPodIndex, setHoveredPodIndex] = useState(null);
  // Fullscreen lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % prizeCeremonyPhotos.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [prizeCeremonyPhotos.length]);

  // Auto-dismiss hover mini gallery on window scroll
  useEffect(() => {
    const handleScroll = () => {
      if (hoveredPodIndex !== null) {
        setHoveredPodIndex(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hoveredPodIndex]);

  const openLightboxForPod = (pod, photoIndex = 0) => {
    setActiveEvent(pod);
    setActivePhotoIdx(photoIndex);
    setLightboxOpen(true);
  };

  const openLightboxForWinners = (index = 0) => {
    setActiveEvent({
      name: "Prize Ceremony & Winners",
      photos: prizeCeremonyPhotos.map((p) => p.image),
    });
    setActivePhotoIdx(index);
    setLightboxOpen(true);
  };

  return (
    <section
      id="flagship-arenas"
      className="min-h-screen relative py-24 px-4 md:px-8 pl-16 md:pl-28"
    >
      <div className="max-w-7xl mx-auto">
        {/* Stage Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full border border-[var(--neon)]/40 mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--neon)] animate-pulse"></span>
            <span className="font-orbitron text-xs font-bold tracking-widest text-[var(--neon)] uppercase">
              CHAPTER III • THE ARENA // 7 FLAGSHIP HIGHLIGHTS
            </span>
          </div>

          <h2 className="font-orbitron text-3xl md:text-6xl font-black text-white leading-tight">
            Enter the <span className="text-[var(--neon)]">Arena</span>.
          </h2>
          <p className="mt-2 text-base md:text-lg text-white/70 font-oxanium max-w-3xl">
            Showcasing the top 7 flagship arenas, battlegrounds, and pro-nites arranged by event timeline.
            Hover over any thumbnail to explore its photo memories, or click to view full resolution.
          </p>
        </motion.div>

        {/* 7 Floating Holographic Pods */}
        <div className="space-y-16">
          {featuredReel.map((pod, index) => {
            const isHovered = hoveredPodIndex === index;

            return (
              <motion.div
                key={pod.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="relative group"
                onMouseEnter={() => setHoveredPodIndex(index)}
                onMouseLeave={() => setHoveredPodIndex(null)}
              >
                <GlassCard className="p-6 md:p-10 border border-white/15 hover:border-[var(--neon)]/60 transition-all duration-500 overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.8)]">
                  <div className="flex flex-col lg:flex-row items-center gap-8">
                    {/* Left: Original Event Poster Thumbnail */}
                    <div
                      className="w-full lg:w-1/2 relative aspect-video rounded-xl overflow-hidden bg-black/60 border border-white/20 group-hover:border-[var(--neon)]/60 group-hover:scale-[1.02] transition-all duration-500 shadow-2xl cursor-pointer"
                      onClick={() => openLightboxForPod(pod, 0)}
                    >
                      <Image
                        src={pod.image}
                        alt={pod.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                      {/* Status Badge */}
                      <div className="absolute top-3 right-3 z-10">
                        <span className="glass px-3 py-1 text-[11px] font-orbitron font-bold text-white border border-[var(--neon)]/50 rounded-full shadow-lg bg-black/80">
                          ⚡ {pod.status}
                        </span>
                      </div>

                      {/* Flagship Badge */}
                      <div className="absolute top-3 left-3 z-10 glass px-2.5 py-1 border border-yellow-400/60 bg-black/80 rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(250,204,21,0.4)]">
                        <span className="text-[10px]">⭐</span>
                        <span className="font-orbitron text-[10px] font-bold text-yellow-300 uppercase tracking-wider">
                          FLAGSHIP EVENT
                        </span>
                      </div>

                      {/* Hover Prompt Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                        <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron font-bold text-[var(--neon)] border border-[var(--neon)]/50 shadow-md">
                          🔍 Hover to Explore Memories
                        </span>
                      </div>

                      {/* Category Label */}
                      <div className="absolute bottom-3 left-3">
                        <span className="text-xs font-orbitron font-bold text-[var(--neon)] tracking-wider uppercase">
                          {pod.category}
                        </span>
                      </div>
                    </div>

                    {/* Right: Pod Details & Narrative */}
                    <div className="w-full lg:w-1/2 space-y-4">
                      <div className="flex items-center gap-3 text-xs font-orbitron text-white/60">
                        <span className="text-[var(--neon)]">📅 {pod.date}</span>
                        <span>•</span>
                        <span className="text-[var(--neon-purple)]">📍 {pod.venue}</span>
                      </div>

                      <h3 className="font-orbitron text-2xl md:text-4xl font-extrabold text-white group-hover:text-[var(--neon)] transition-colors">
                        {pod.name}
                      </h3>

                      <p className="font-oxanium text-sm md:text-base font-semibold text-[var(--neon-purple)] italic">
                        "{pod.tagline}"
                      </p>

                      <p className="font-oxanium text-sm md:text-base text-white/80 leading-relaxed text-justify">
                        {pod.description}
                      </p>

                      {/* Mini Thumbnail Gallery Strip inside Card */}
                      <div className="pt-2">
                        <div className="text-[10px] font-orbitron font-bold text-white/60 uppercase mb-2 flex items-center justify-between">
                          <span>Event Timeline Memories:</span>
                          <span className="text-[var(--neon)]">Click to enlarge</span>
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto pb-1">
                          {pod.photos.map((photo, pIdx) => (
                            <button
                              key={photo + pIdx}
                              onClick={(e) => {
                                e.stopPropagation();
                                openLightboxForPod(pod, pIdx);
                              }}
                              className="relative w-16 h-12 rounded-lg overflow-hidden border border-white/20 hover:border-[var(--neon)] hover:scale-105 transition-all flex-shrink-0 cursor-pointer shadow-sm"
                            >
                              <Image
                                src={photo}
                                alt={`${pod.name} timeline memory`}
                                fill
                                className="object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 flex items-center justify-between border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => openLightboxForPod(pod, 0)}
                          className="font-orbitron text-xs text-[var(--neon)] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                        >
                          View Full Gallery <span>→</span>
                        </button>
                        <Link
                          href={`/events?search=${encodeURIComponent(pod.name)}`}
                          className="font-orbitron text-xs text-white/60 hover:text-white"
                        >
                          Archive Info
                        </Link>
                      </div>
                    </div>
                  </div>
                </GlassCard>

                {/* Hover Popover Gallery (Dismissed on Scroll) */}
                <AnimatePresence>
                  {isHovered && pod.photos.length > 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-6 right-6 -bottom-16 z-30 pointer-events-auto"
                    >
                      <div className="glass p-3 rounded-xl border border-[var(--neon)]/50 shadow-[0_0_30px_rgba(0,255,240,0.35)] bg-black/95 backdrop-blur-xl">
                        <div className="flex items-center justify-between mb-2 px-1">
                          <span className="font-orbitron text-xs font-bold text-[var(--neon)]">
                            ⭐ FLAGSHIP MEMORY VAULT
                          </span>
                          <span className="text-[10px] font-oxanium text-white/60">
                            Click photo for fullscreen (Auto-dismisses on scroll)
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5 overflow-x-auto p-0.5">
                          {pod.photos.map((photo, pIdx) => (
                            <button
                              key={photo + pIdx}
                              onClick={(e) => {
                                e.stopPropagation();
                                openLightboxForPod(pod, pIdx);
                              }}
                              className="relative w-20 h-14 rounded-lg overflow-hidden border-2 border-white/20 hover:border-[var(--neon)] hover:scale-105 transition-all flex-shrink-0 cursor-pointer shadow-md"
                            >
                              <Image
                                src={photo}
                                alt={`${pod.name} gallery thumbnail`}
                                fill
                                className="object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* ================= GRAND PRIZE DISTRIBUTION CEREMONY CAROUSEL ================= */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mt-28"
        >
          <GlassCard className="p-6 md:p-12 border-2 border-yellow-400/50 shadow-[0_0_50px_rgba(250,204,21,0.25)] rounded-3xl bg-black/85 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-yellow-400/10 blur-3xl pointer-events-none"></div>

            {/* Section Badge */}
            <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
              <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full border border-yellow-400/60 shadow-[0_0_15px_rgba(250,204,21,0.3)]">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-ping"></span>
                <span className="font-orbitron text-xs font-bold tracking-widest text-yellow-300 uppercase">
                  🏆 THE CLIMAX // GRAND PRIZE DISTRIBUTION & HONORS
                </span>
              </div>

              {/* Slide Counter / Switcher */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setCurrentSlide((prev) =>
                      prev === 0 ? prizeCeremonyPhotos.length - 1 : prev - 1
                    )
                  }
                  className="glass w-9 h-9 rounded-full border border-white/20 hover:border-yellow-400 text-white flex items-center justify-center transition-colors"
                  aria-label="Previous Slide"
                >
                  ‹
                </button>
                <button
                  onClick={() =>
                    setCurrentSlide((prev) => (prev + 1) % prizeCeremonyPhotos.length)
                  }
                  className="glass w-9 h-9 rounded-full border border-white/20 hover:border-yellow-400 text-white flex items-center justify-center transition-colors"
                  aria-label="Next Slide"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Carousel Main Slide */}
              <div
                className="lg:col-span-8 relative aspect-[16/10] rounded-2xl overflow-hidden border-2 border-yellow-400/40 shadow-2xl bg-black cursor-pointer group"
                onClick={() => openLightboxForWinners(currentSlide)}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={prizeCeremonyPhotos[currentSlide].image}
                      alt={prizeCeremonyPhotos[currentSlide].title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>

                    {/* Bottom Caption Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 glass p-3 md:p-4 rounded-xl border border-white/20 bg-black/80">
                      <h4 className="font-orbitron text-base md:text-xl font-bold text-yellow-300">
                        {prizeCeremonyPhotos[currentSlide].title}
                      </h4>
                      <p className="font-oxanium text-xs md:text-sm text-white/80 mt-1">
                        {prizeCeremonyPhotos[currentSlide].description}
                      </p>
                    </div>

                    {/* Click prompt */}
                    <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-xs font-orbitron font-bold text-yellow-300 border border-yellow-400/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      🔍 Fullscreen
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Side: Winner Story & Thumbnail Selector */}
              <div className="lg:col-span-4 space-y-6">
                <div>
                  <h3 className="font-orbitron text-2xl md:text-3xl font-extrabold text-white">
                    Celebrating Our <span className="text-yellow-400">Champions</span>.
                  </h3>
                  <p className="mt-3 font-oxanium text-sm text-white/80 leading-relaxed text-justify">
                    After 48 hours of intense competition, relentless coding, circuit soldering, and high-speed robotic sprints, 
                    the national champions were honored on the main stage with cash prizes, medals, and prestigious trophies!
                  </p>
                </div>

                {/* Thumbnail Strip */}
                <div className="space-y-2">
                  <span className="text-[10px] font-orbitron font-bold text-white/60 uppercase">
                    Select Ceremony Moment:
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {prizeCeremonyPhotos.map((photo, pIdx) => (
                      <button
                        key={photo.image + pIdx}
                        onClick={() => setCurrentSlide(pIdx)}
                        className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                          currentSlide === pIdx
                            ? "border-yellow-400 scale-105 shadow-[0_0_12px_rgba(250,204,21,0.6)]"
                            : "border-white/20 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={photo.image}
                          alt={photo.title}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => openLightboxForWinners(currentSlide)}
                    className="w-full glass py-3 border border-yellow-400/60 hover:bg-yellow-400 hover:text-black font-orbitron text-xs font-bold text-yellow-300 rounded-xl transition-all shadow-[0_0_20px_rgba(250,204,21,0.2)]"
                  >
                    View All Prize Ceremony Photos in Lightbox →
                  </button>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* View All Events Link Button */}
        <div className="mt-16 text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-3 glass px-10 py-4 border-2 border-[var(--neon)] text-white hover:bg-[var(--neon)] hover:text-black font-orbitron text-sm md:text-base font-bold rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(0,255,240,0.35)] hover:scale-105"
          >
            View All 24 Events & Complete Photo Archive →
          </Link>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeEvent && (
        <ImageLightbox
          isOpen={lightboxOpen}
          photos={activeEvent.photos}
          currentIndex={activePhotoIdx}
          eventName={activeEvent.name}
          onClose={() => setLightboxOpen(false)}
          onNext={() => setActivePhotoIdx((prev) => (prev + 1) % activeEvent.photos.length)}
          onPrev={() =>
            setActivePhotoIdx(
              (prev) => (prev - 1 + activeEvent.photos.length) % activeEvent.photos.length
            )
          }
          onSelectIndex={(idx) => setActivePhotoIdx(idx)}
        />
      )}
    </section>
  );
}
