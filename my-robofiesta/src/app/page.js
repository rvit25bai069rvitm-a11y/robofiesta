"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import PreloaderCurtain from "@/components/cinematic/PreloaderCurtain";
import AudioController from "@/components/cinematic/AudioController";
import AutoScrollController from "@/components/cinematic/AutoScrollController";
import TimelineSpine from "@/components/cinematic/TimelineSpine";
import Cinematic3DCanvas from "@/components/cinematic/Cinematic3DCanvas";
import Act1Dormant from "@/components/cinematic/Act1Dormant";
import Act2Ignition from "@/components/cinematic/Act2Ignition";
import Act3Arena from "@/components/cinematic/Act3Arena";
import Act4Minds from "@/components/cinematic/Act4Minds";
import Act5AlliesFinale from "@/components/cinematic/Act5AlliesFinale";

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#05060A] text-white selection:bg-[var(--neon)] selection:text-black overflow-x-hidden">
      {/* Cinematic Energy Preloader */}
      <PreloaderCurtain onComplete={() => setPreloaderDone(true)} />

      {/* Interactive Web Audio Synthesizer Toggle */}
      <AudioController />

      {/* Auto Scroll 3D Cinema Player */}
      <AutoScrollController />

      {/* Continuous Aligned Timeline Spine */}
      <TimelineSpine />

      {/* 3D Three.js WebGL Robotic Core Canvas */}
      <Cinematic3DCanvas />

      {/* Top Floating Cyber HUD Navigation */}
      <Navbar />

      {/* Act I — DORMANT (Hero / The Present, frozen) */}
      <Act1Dormant />

      {/* Act II — IGNITION (The origin — RVITM 2025) */}
      <Act2Ignition />

      {/* Act III — THE ARENA (Event Catalog Cinematic Reel) */}
      <Act3Arena />

      {/* Act IV — THE MINDS (Faculty & Mentors Portrait Wall) */}
      <Act4Minds />

      {/* Act V — THE ALLIES (Sponsors Constellation - Logos ONLY) + Finale */}
      <Act5AlliesFinale />
    </main>
  );
}