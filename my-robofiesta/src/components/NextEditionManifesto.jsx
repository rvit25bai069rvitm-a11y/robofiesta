"use client";

import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import GlassCard from "@/components/GlassCard";
import StarBorder from "@/components/StarBorder";

export default function NextEditionManifesto() {
  const [formData, setFormData] = useState({ name: "", email: "", college: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setIsSubmitted(true);
    }
  };

  const pillars = [
    {
      icon: "🤖",
      title: "Autonomous Robotics & Combat Arenas",
      description: "Custom-built obstacle tracks, heavy combat bot arenas, and automated drone racing circuits.",
    },
    {
      icon: "⚡",
      title: "Generative AI & LLM Sandboxes",
      description: "Dedicated GPU-accelerated hackathon tracks solving industry-grade artificial intelligence use cases.",
    },
    {
      icon: "💎",
      title: "Higher Prize Pools & Incubation",
      description: "Venture capital backing, seed grants, and direct incubation opportunities for winning prototypes.",
    },
    {
      icon: "🎉",
      title: "Arena-Scale Pro-Nite Extravaganza",
      description: "International EDM artists, celebrity headliners, and state-of-the-art concert audio-visual production.",
    },
  ];

  return (
    <section id="next-edition" className="section py-14 md:py-24 relative overflow-hidden">
      {/* Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[var(--neon)]/10 via-[var(--neon-purple)]/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 md:px-6 relative z-10">
        <SectionHeading>The Next Chapter: See You Soon!</SectionHeading>

        <p className="mt-3 text-center text-base md:text-lg text-white/80 max-w-3xl mx-auto font-oxanium leading-relaxed">
          RoboFiesta 2025 set the standard. The upcoming edition will shatter it. 
          We are engineering a bigger, bolder, and more immersive festival for every creator, engineer, and gamer.
        </p>

        {/* 4 Next-Gen Pillars */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <GlassCard
              key={pillar.title}
              className="p-6 border border-white/10 hover:border-[var(--neon)]/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="text-4xl mb-4">{pillar.icon}</div>
                <h3 className="font-orbitron text-lg font-bold text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs md:text-sm text-white/70 font-oxanium leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 font-orbitron text-[10px] text-[var(--neon)] uppercase tracking-wider">
                Phase 0{index + 1} Upgrade
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Pre-Registration VIP Access Card */}
        <div className="mt-14 max-w-3xl mx-auto">
          <GlassCard className="p-6 md:p-10 border-2 border-[var(--neon-purple)]/50 shadow-[0_0_40px_rgba(179,136,255,0.2)]">
            <div className="text-center mb-6">
              <span className="font-orbitron text-xs font-bold text-[var(--neon-purple)] uppercase tracking-widest bg-[var(--neon-purple)]/10 px-3 py-1 rounded-full border border-[var(--neon-purple)]/30">
                Exclusive VIP Early Access
              </span>
              <h3 className="font-orbitron text-2xl md:text-3xl font-extrabold text-white mt-3">
                Be the First to Know When We Drop
              </h3>
              <p className="text-xs md:text-sm text-white/70 font-oxanium mt-1">
                Get early-bird ticket discounts, hackathon problem statement previews, and priority passes.
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center py-8 space-y-3">
                <div className="text-5xl animate-bounce">🚀</div>
                <h4 className="font-orbitron text-xl font-bold text-[var(--neon)]">
                  You're on the VIP List!
                </h4>
                <p className="text-sm text-white/80 font-oxanium">
                  Thank you, <strong className="text-white">{formData.name}</strong>. We'll beam the earliest updates straight to <strong className="text-[var(--neon)]">{formData.email}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-orbitron text-white/80 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-black/40 border border-white/20 text-white font-oxanium text-sm focus:border-[var(--neon)] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-orbitron text-white/80 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. alex@college.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-black/40 border border-white/20 text-white font-oxanium text-sm focus:border-[var(--neon)] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-orbitron text-white/80 mb-1">
                    College / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. RVITM, Bengaluru"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-black/40 border border-white/20 text-white font-oxanium text-sm focus:border-[var(--neon)] focus:outline-none transition-colors"
                  />
                </div>

                <div className="pt-2 flex justify-center">
                  <StarBorder
                    as="button"
                    type="submit"
                    className="text-sm md:text-base font-bold w-full md:w-auto"
                    color="var(--neon-purple)"
                    speed="1.5s"
                  >
                    <span className="px-6 py-1">Claim Early VIP Access ✨</span>
                  </StarBorder>
                </div>
              </form>
            )}
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
