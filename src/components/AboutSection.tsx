"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const features = [
  "End-to-end digital transformation expertise",
  "AI-first approach to solving business problems",
  "Dedicated team with cross-industry experience",
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="about" className="py-24 lg:py-32 bg-[#0B0F19] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#534AB7]/5 via-transparent to-[#06B6D4]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div variants={fadeUpVariants}>
              <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#534AB7] mb-4 px-4 py-1.5 rounded-full bg-[#534AB7]/10 border border-[#534AB7]/20">
                About SlashNest
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUpVariants}
              className="text-4xl lg:text-5xl font-bold font-sora text-white leading-[1.15] mb-6"
            >
              We Build Digital Systems That Drive{" "}
              <span className="bg-gradient-to-r from-[#534AB7] to-[#8B5CF6] bg-clip-text text-transparent">
                Real Business Growth
              </span>

            </motion.h2>

            <motion.p
              variants={fadeUpVariants}
              className="text-[#94A3B8] text-lg leading-relaxed mb-6"
            >
              SlashNest is a premium digital innovation studio specializing in building intelligent systems that help businesses scale. From startups to enterprises, we deliver solutions that create measurable impact.
            </motion.p>

            <motion.p
              variants={fadeUpVariants}
              className="text-[#94A3B8] leading-relaxed mb-8"
            >
              Our multidisciplinary team combines deep technical expertise with strategic thinking to solve the toughest digital challenges. We don&apos;t just build products — we engineer competitive advantages.
            </motion.p>

            <motion.div variants={fadeUpVariants} className="space-y-4 mb-10">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-[#534AB7] mt-0.5 shrink-0" />
                  <span className="text-[#D1D5DB] text-sm">{feature}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUpVariants}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-[#534AB7] to-[#8B5CF6] hover:from-[#7F77DD] hover:to-[#a78bfa] transition-all duration-300 shadow-lg shadow-[#534AB7]/25 hover:shadow-[#534AB7]/40 hover:scale-105 group"
              >
                Learn More
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative flex items-center justify-center"
          >
            {/* Central orb */}
            <div className="absolute w-80 h-80 bg-gradient-radial from-[#534AB7]/40 via-[#534AB7]/10 to-transparent rounded-full blur-3xl" />

            {/* Main card */}
            <div className="relative z-10 w-full max-w-sm">
              <div className="bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-3xl p-8">
                <div className="text-center mb-8">
                  <div className="text-5xl font-bold font-sora bg-gradient-to-r from-[#534AB7] to-[#8B5CF6] bg-clip-text text-transparent mb-2">
                    5+
                  </div>
                  <div className="text-[#94A3B8] text-sm">Years of Excellence</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Projects", value: "150+", color: "#534AB7" },
                    { label: "Clients", value: "50+", color: "#8B5CF6" },
                    { label: "Countries", value: "25+", color: "#06B6D4" },
                    { label: "Experts", value: "40+", color: "#1D9E75" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center"
                    >
                      <div className="text-2xl font-bold font-sora mb-1" style={{ color: item.color }}>
                        {item.value}
                      </div>
                      <div className="text-xs text-[#94A3B8]">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-2xl p-4 w-40"
              >
                <div className="text-xs text-[#94A3B8] mb-1">Avg. Delivery</div>
                <div className="text-xl font-bold text-white font-sora">8 Weeks</div>
                <div className="text-xs text-[#1D9E75]">On schedule</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-2xl p-4 w-44"
              >
                <div className="text-xs text-[#94A3B8] mb-1">Client Rating</div>
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
                <div className="text-xs text-[#D1D5DB]">4.9 / 5.0</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
