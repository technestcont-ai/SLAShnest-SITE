"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "98%", label: "Success Rate" },
  { value: "50+", label: "Enterprise Clients" },
  { value: "5 Yrs", label: "Experience" },
];

const particles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 4,
  duration: Math.random() * 6 + 4,
}));

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0B0F19] overflow-hidden pt-20">
      {/* Animated gradient orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#534AB7]/30 via-[#534AB7]/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-3/4 right-0 w-[400px] h-[400px] bg-gradient-radial from-[#06B6D4]/15 via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-radial from-[#8B5CF6]/15 via-transparent to-transparent blur-3xl pointer-events-none" />

      {/* SVG Grid Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/20 pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.6, 0.1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating glass UI cards */}
      <motion.div
        className="absolute top-32 right-[8%] hidden xl:block"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 w-52">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#534AB7] to-[#8B5CF6] flex items-center justify-center text-xs font-bold">AI</div>
            <div>
              <div className="text-xs font-semibold text-white">AI Integration</div>
              <div className="text-xs text-[#94A3B8]">Active</div>
            </div>
          </div>
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full w-4/5 bg-gradient-to-r from-[#534AB7] to-[#8B5CF6] rounded-full" />
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-40 left-[6%] hidden xl:block"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      >
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 w-48">
          <div className="text-xs text-[#94A3B8] mb-1">Projects Launched</div>
          <div className="text-2xl font-bold text-white font-sora">150+</div>
          <div className="text-xs text-[#1D9E75] mt-1">↑ 24% this quarter</div>
        </div>
      </motion.div>

      <motion.div
        className="absolute top-1/2 right-[4%] hidden xl:block"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 w-44">
          <div className="text-xs text-[#94A3B8] mb-2">Client Satisfaction</div>
          <div className="flex items-end gap-1">
            {[70, 85, 60, 90, 80, 95].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-[#534AB7] to-[#8B5CF6]" style={{ height: `${h * 0.35}px` }} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div variants={fadeUpVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#534AB7]/15 border border-[#534AB7]/30 text-sm font-medium text-[#8B5CF6]">
              <span className="w-2 h-2 rounded-full bg-[#534AB7] animate-pulse" />
              Digital Innovation Studio
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUpVariants}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold font-sora text-white leading-[1.1] mb-6 max-w-5xl"
          >
            Building{" "}
            <span className="bg-gradient-to-r from-[#534AB7] via-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
              Intelligent Digital Systems
            </span>{" "}
            That Scale Businesses.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUpVariants}
            className="text-lg lg:text-xl text-[#94A3B8] max-w-2xl mb-10 leading-relaxed"
          >
            We craft cutting-edge digital solutions — from AI automation to enterprise software — that transform how businesses operate and grow.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUpVariants} className="flex flex-col sm:flex-row items-center gap-4 mb-16">
            <a
              href="#contact"
              className="flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-[#534AB7] to-[#8B5CF6] hover:from-[#7F77DD] hover:to-[#a78bfa] transition-all duration-300 shadow-xl shadow-[#534AB7]/30 hover:shadow-[#534AB7]/50 hover:scale-105 group"
            >
              Start Your Project
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#portfolio"
              className="flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-300 group"
            >
              <Play size={16} className="text-[#8B5CF6]" />
              View Our Work
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUpVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 w-full max-w-3xl"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="text-3xl lg:text-4xl font-bold font-sora bg-gradient-to-r from-white to-[#D1D5DB] bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="text-sm text-[#94A3B8]">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0B0F19] to-transparent pointer-events-none" />
    </section>
  );
}
