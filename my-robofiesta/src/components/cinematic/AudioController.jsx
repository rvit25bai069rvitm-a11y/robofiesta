"use client";

import { useState, useEffect, useRef } from "react";

export default function AudioController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const gainNodeRef = useRef(null);
  const osc1Ref = useRef(null);
  const osc2Ref = useRef(null);
  const lfoRef = useRef(null);

  const startAudio = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;

      const ctx = new AudioContext();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.08, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Deep Sub-Bass Drone (55Hz - A1)
      const osc1 = ctx.createOscillator();
      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(55, ctx.currentTime);

      const filter1 = ctx.createBiquadFilter();
      filter1.type = "lowpass";
      filter1.frequency.setValueAtTime(160, ctx.currentTime);

      osc1.connect(filter1);
      filter1.connect(masterGain);
      osc1.start();
      osc1Ref.current = osc1;

      // Shimmer Cyber Harmonic (110Hz - A2 with slow vibrato)
      const osc2 = ctx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(110, ctx.currentTime);

      const filter2 = ctx.createBiquadFilter();
      filter2.type = "bandpass";
      filter2.frequency.setValueAtTime(440, ctx.currentTime);
      filter2.Q.setValueAtTime(4, ctx.currentTime);

      // Low frequency oscillator for cosmic pulsation
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.2, ctx.currentTime); // 0.2 Hz slow breath
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(30, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter2.frequency);
      lfo.start();
      lfoRef.current = lfo;

      osc2.connect(filter2);
      filter2.connect(masterGain);
      osc2.start();
      osc2Ref.current = osc2;

      setIsPlaying(true);
    } catch (e) {
      console.warn("Audio synthesis not permitted without interaction", e);
    }
  };

  const stopAudio = () => {
    try {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 0.5);
        setTimeout(() => {
          if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
            audioCtxRef.current.close();
          }
          setIsPlaying(false);
        }, 500);
      }
    } catch (e) {
      setIsPlaying(false);
    }
  };

  const toggleAudio = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={toggleAudio}
        aria-label="Toggle cinematic audio"
        className="glass px-3.5 py-2.5 rounded-full border border-[var(--neon)]/40 flex items-center gap-2.5 hover:border-[var(--neon)] hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(0,255,240,0.25)] group"
      >
        <span className="relative flex h-2 w-2">
          {isPlaying && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--neon)] opacity-75"></span>
          )}
          <span className={`relative inline-flex rounded-full h-2 w-2 ${isPlaying ? 'bg-[var(--neon)]' : 'bg-white/40'}`}></span>
        </span>
        <span className="font-orbitron text-[11px] font-bold tracking-wider text-white group-hover:text-[var(--neon)]">
          {isPlaying ? "AUDIO: ON" : "AUDIO: OFF"}
        </span>
        <svg
          className={`w-3.5 h-3.5 ${isPlaying ? 'text-[var(--neon)]' : 'text-white/50'}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {isPlaying ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          )}
        </svg>
      </button>
    </div>
  );
}
