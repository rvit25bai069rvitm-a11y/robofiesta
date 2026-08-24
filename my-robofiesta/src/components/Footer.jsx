"use client";

import Link from "next/link";
import { YouTubeIcon, InstagramIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="mt-20 md:mt-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="glass p-8 rounded-t-2xl border-t border-x border-white/10 bg-black/80">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand Title and Navigation */}
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Link href="/" className="font-orbitron text-2xl font-bold text-white hover:text-[var(--neon)] transition-colors">
                RoboFiesta <span className="text-[var(--neon)]">2025</span>
              </Link>
              
              {/* Functional Footer Navigation */}
              <div className="flex items-center gap-4 text-sm font-oxanium">
                <Link 
                  href="/team" 
                  className="text-white/70 hover:text-[var(--neon)] transition-colors duration-200"
                >
                  Core Team
                </Link>
                <span className="text-white/30">•</span>
                <Link 
                  href="/events" 
                  className="text-white/70 hover:text-[var(--neon)] transition-colors duration-200"
                >
                  All 24 Events Archive
                </Link>
                <span className="text-white/30">•</span>
                <a 
                  href="/#the-story" 
                  className="text-white/70 hover:text-[var(--neon)] transition-colors duration-200"
                >
                  Retrospective Film
                </a>
              </div>
            </div>

            {/* Official Social Links (Instagram & YouTube) */}
            <div className="flex items-center gap-6">
              <span className="text-xs font-orbitron text-white/50 hidden sm:inline-block uppercase tracking-wider">
                Follow the Movement:
              </span>
              <InstagramIcon />
              <YouTubeIcon />
            </div>
          </div>

          {/* Bottom Note */}
          <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-white/60 text-xs font-oxanium gap-2">
            <div>
              © {new Date().getFullYear()} RoboFiesta • RV Institute of Technology and Management.
            </div>
            <div className="text-[var(--neon)] font-orbitron font-semibold">
              RoboFiesta 2026 Upcoming with More Energy & Enthusiasm!
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}