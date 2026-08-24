"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import ImageLightbox from "@/components/ImageLightbox";

function getImagePath(eventName, imagePath) {
  if (imagePath && imagePath.trim() !== "") {
    const fileName = imagePath.split("/").pop();
    return `/img/${fileName}`;
  }
  return "/img/logo.png";
}

export default function EventCard({ event }) {
  const imagePath = getImagePath(event.eventName, event.image);
  const photos = event.photos && event.photos.length > 0 ? event.photos : [imagePath];
  const isFlagship = photos.length > 2 || event.isFlagship;

  // Mini gallery hover state
  const [isHovered, setIsHovered] = useState(false);
  // Fullscreen lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // Auto-dismiss mini gallery on window scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isHovered) {
        setIsHovered(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHovered]);

  const openLightbox = (index = 0) => {
    setActivePhotoIdx(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <div
        className="relative block h-full select-none"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <GlassCard className="overflow-hidden flex flex-col group transition-all duration-300 relative h-full border border-white/10 hover:border-[var(--neon)]/60 shadow-lg">
          {/* Event Poster Thumbnail */}
          <div
            className="relative w-full aspect-video bg-white/5 cursor-pointer overflow-hidden"
            onClick={() => openLightbox(0)}
          >
            {/* Sold Out Badge */}
            <div className="absolute top-3 right-3 z-10 glass px-3 py-1 border-2 border-red-500/60 bg-black/70">
              <span className="font-orbitron text-xs font-bold text-red-400">
                {event.eventName === "Hack-A-Day" ? "MAXED OUT" : "SOLD OUT"}
              </span>
            </div>

            {/* Flagship Badge (No numbers displayed) */}
            {isFlagship && (
              <div className="absolute top-3 left-3 z-10 glass px-2.5 py-1 border border-yellow-400/60 bg-black/70 rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(250,204,21,0.4)]">
                <span className="text-[10px]">⭐</span>
                <span className="font-orbitron text-[10px] font-bold text-yellow-300 uppercase tracking-wider">
                  FLAGSHIP EVENT
                </span>
              </div>
            )}

            <Image
              src={imagePath}
              alt={event.eventName}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* Quick View Prompt Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
              <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron font-bold text-[var(--neon)] border border-[var(--neon)]/50 shadow-md">
                🔍 Click to View Memories
              </span>
            </div>
          </div>

          {/* Event Details */}
          <div className="p-5 flex flex-col justify-between flex-grow">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-orbitron font-semibold text-[var(--neon)] uppercase tracking-wider">
                  {event.category}
                </span>
              </div>

              <h3 className="font-orbitron text-xl font-bold text-white group-hover:text-[var(--neon)] transition-colors">
                {event.eventName}
              </h3>

              <div className="text-xs text-white/60 mt-1 font-oxanium">
                📅 {event.date}
              </div>
              {event.time && (
                <div className="text-xs text-[var(--neon)] mt-0.5 font-oxanium">
                  ⏰ {event.time}
                </div>
              )}
              {event.venue && (
                <div className="text-xs text-[var(--neon-purple)] mt-0.5 font-oxanium">
                  📍 {event.venue}
                </div>
              )}
            </div>

            {/* Gallery Trigger Button */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="font-orbitron text-[11px] text-red-400 font-bold">
                Concluded Archive
              </span>
              <button
                type="button"
                onClick={() => openLightbox(0)}
                className="text-xs font-orbitron font-bold text-[var(--neon)] hover:underline flex items-center gap-1 cursor-pointer"
              >
                View Photos →
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Floating Mini Gallery on Hover (Auto-dismissed on scroll) */}
        <AnimatePresence>
          {isHovered && photos.length > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute left-2 right-2 -bottom-16 z-30 pointer-events-auto"
            >
              <div className="glass p-2.5 rounded-xl border border-[var(--neon)]/50 shadow-[0_0_25px_rgba(0,255,240,0.3)] bg-black/90 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-1.5 px-1">
                  <span className="font-orbitron text-[10px] font-bold text-[var(--neon)]">
                    {isFlagship ? "⭐ FLAGSHIP GALLERY" : "EVENT GALLERY"}
                  </span>
                  <span className="text-[9px] font-oxanium text-white/60">
                    Click photo for fullscreen
                  </span>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto p-0.5">
                  {photos.map((photo, pIdx) => (
                    <button
                      key={photo + pIdx}
                      onClick={(e) => {
                        e.stopPropagation();
                        openLightbox(pIdx);
                      }}
                      className="relative w-14 h-11 rounded-lg overflow-hidden border border-white/20 hover:border-[var(--neon)] hover:scale-105 transition-all flex-shrink-0 cursor-pointer shadow-sm"
                    >
                      <Image
                        src={photo}
                        alt={`${event.eventName} memory`}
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
      </div>

      {/* Fullscreen Lightbox */}
      <ImageLightbox
        isOpen={lightboxOpen}
        photos={photos}
        currentIndex={activePhotoIdx}
        eventName={event.eventName}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setActivePhotoIdx((prev) => (prev + 1) % photos.length)}
        onPrev={() => setActivePhotoIdx((prev) => (prev - 1 + photos.length) % photos.length)}
        onSelectIndex={(idx) => setActivePhotoIdx(idx)}
      />
    </>
  );
}