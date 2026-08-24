"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";

export default function Act4Minds() {
  const mentorsList = [
    {
      name: "Dr. A. Rao",
      role: "Aerospace Researcher & Academic Keynote Mentor",
      department: "Aeronautical Systems & Robotics",
      description: "Pioneering deep-tech research and guiding students through autonomous avionics, system architecture, and machine intelligence paradigms.",
    },
    {
      name: "Prof. Priya Sharma",
      role: "Lead Robotics & Hardware Mentor",
      department: "Robotics & Embedded Automation",
      description: "Mentoring teams through real-time embedded controllers, PCB circuit debugging, and obstacle-course robotics kinematics.",
    },
    {
      name: "Dr. Karan Patel",
      role: "Senior AI Scientist & Hackathon Evaluator",
      department: "Artificial Intelligence & Cloud Systems",
      description: "Guiding overnight hackathon squads to deploy production-grade LLM architectures, transformer models, and real-time APIs.",
    },
    {
      name: "Prof. Maya Iyer",
      role: "Product & Strategy Faculty Lead",
      department: "Innovation, Incubation & Entrepreneurship",
      description: "Empowering student founders and strategic pitch finalists to transform technical prototypes into viable venture startups.",
    },
  ];

  return (
    <section
      id="mentors"
      className="min-h-screen relative py-24 px-4 md:px-8 pl-16 md:pl-28"
    >
      <div className="max-w-7xl mx-auto">
        {/* Stage Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full border border-yellow-400/40 mb-4 shadow-[0_0_20px_rgba(250,204,21,0.2)]">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
            <span className="font-orbitron text-xs font-bold tracking-widest text-yellow-400 uppercase">
              CHAPTER IV • THE MINDS // FACULTY & TEACHERS
            </span>
          </div>

          <h2 className="font-orbitron text-3xl md:text-6xl font-black text-white leading-tight">
            The <span className="text-yellow-400">Minds</span> Behind It.
          </h2>
          <p className="mt-2 text-base md:text-lg text-white/80 font-oxanium italic">
            "Behind every great innovation, a dedicated teacher."
          </p>
        </motion.div>

        {/* Warm Golden Wall - Names and Descriptions Only (No PFPs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentorsList.map((mentor, index) => (
            <motion.div
              key={mentor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <GlassCard className="p-7 border border-yellow-400/30 hover:border-yellow-400/80 transition-all duration-500 shadow-[0_0_25px_rgba(250,204,21,0.1)] group flex flex-col justify-between h-full bg-black/70">
                <div>
                  {/* Subtle Top Accent */}
                  <div className="w-8 h-[2px] bg-gradient-to-r from-yellow-400 to-transparent mb-4"></div>

                  <h3 className="font-orbitron text-xl font-bold text-white group-hover:text-yellow-300 transition-colors">
                    {mentor.name}
                  </h3>

                  <p className="font-orbitron text-xs font-semibold text-yellow-400/90 mt-1 uppercase tracking-wider">
                    {mentor.role}
                  </p>

                  <p className="font-oxanium text-xs text-white/50 mt-1">
                    {mentor.department}
                  </p>

                  <p className="mt-5 font-oxanium text-sm text-white/80 leading-relaxed border-t border-white/10 pt-4 text-justify">
                    {mentor.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/10 text-[10px] font-orbitron text-yellow-400/70 uppercase tracking-wider flex items-center justify-between">
                  <span>RVITM Academic Council</span>
                  <span>⚡ MENTOR</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Faculty Tribute Note */}
        <div className="mt-14 glass p-6 rounded-2xl border border-yellow-400/20 text-center max-w-3xl mx-auto">
          <p className="font-oxanium text-sm md:text-base text-white/90 leading-relaxed">
            Our deepest gratitude to the respected teachers, faculty advisors, and departmental leadership 
            of <strong className="text-white">RV Institute of Technology and Management</strong> for empowering 
            the student community to engineer RoboFiesta 2025 to national acclaim.
          </p>
        </div>
      </div>
    </section>
  );
}
