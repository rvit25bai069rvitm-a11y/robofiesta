"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function ImageLightbox({
  isOpen,
  photos = [],
  currentIndex = 0,
  eventName = "",
  onClose,
  onNext,
  onPrev,
  onSelectIndex,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !photos || photos.length === 0) return null;

  const currentPhoto = photos[currentIndex] || photos[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 backdrop-blur-md select-none p-4 md:p-8">
        {/* Backdrop click to close */}
        <div className="absolute inset-0" onClick={onClose} />

        {/* Top Control Bar */}
        <div className="absolute top-4 left-4 right-4 z-50 flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-3">
            <span className="font-orbitron text-xs font-bold text-[var(--neon)] uppercase tracking-wider glass px-3 py-1.5 rounded-full border border-[var(--neon)]/40">
              📸 {eventName}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Lightbox"
            className="glass w-10 h-10 rounded-full border border-white/20 hover:border-red-500 hover:text-red-400 flex items-center justify-center text-white transition-all duration-200"
          >
            ✕
          </button>
        </div>

        {/* Previous Button */}
        {photos.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 glass w-12 h-12 rounded-full border border-white/30 hover:border-[var(--neon)] text-white hover:text-[var(--neon)] flex items-center justify-center text-xl transition-all duration-200 shadow-xl"
          >
            ‹
          </button>
        )}

        {/* Next Button */}
        {photos.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 glass w-12 h-12 rounded-full border border-white/30 hover:border-[var(--neon)] text-white hover:text-[var(--neon)] flex items-center justify-center text-xl transition-all duration-200 shadow-xl"
          >
            ›
          </button>
        )}

        {/* Main Photo Frame */}
        <motion.div
          key={currentPhoto}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-5xl max-h-[80vh] w-full h-[75vh] z-10 pointer-events-auto flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-[var(--neon)]/50 shadow-[0_0_50px_rgba(0,255,240,0.3)] bg-black/80">
            <Image
              src={currentPhoto}
              alt={`${eventName} gallery image`}
              fill
              className="object-contain p-2"
              sizes="100vw"
              priority
            />
          </div>
        </motion.div>

        {/* Bottom Thumbnails Strip */}
        {photos.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 z-50 flex items-center justify-center gap-2 p-2 pointer-events-auto overflow-x-auto">
            {photos.map((photo, idx) => (
              <button
                key={photo + idx}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectIndex(idx);
                }}
                className={`relative w-14 h-14 rounded-lg overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${
                  idx === currentIndex
                    ? "border-[var(--neon)] scale-110 shadow-[0_0_15px_rgba(0,255,240,0.6)]"
                    : "border-white/20 opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={photo}
                  alt="Thumbnail"
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </AnimatePresence>
  );
}
