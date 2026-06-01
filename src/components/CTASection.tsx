"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="contact" className="py-24 lg:py-32 relative overflow-hidden bg-[#0B0F19]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#534AB7]/20 via-[#8B5CF6]/10 to-[#06B6D4]/20" />

      {/* Decorative orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-radial from-[#534AB7]/40 to-transparent blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-radial from-[#06B6D4]/30 to-transparent blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#8B5CF6]/20 to-transparent blur-3xl pointer-events-none"
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeUpVariants}>
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#8B5CF6] mb-6 px-4 py-1.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20">
              Ready to Start?
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUpVariants}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold font-sora text-white leading-[1.1] mb-6"
          >
            Let&apos;s Build Your Next{" "}
            <span className="bg-gradient-to-r from-[#534AB7] via-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
              Digital Advantage.
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="text-lg lg:text-xl text-[#94A3B8] max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Partner with SlashNest to transform your business with cutting-edge digital solutions. Let&apos;s create something extraordinary together.
          </motion.p>

          <motion.div variants={fadeUpVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:hello@slashnest.com"
              className="flex items-center gap-2 px-10 py-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-[#534AB7] to-[#8B5CF6] hover:from-[#7F77DD] hover:to-[#a78bfa] transition-all duration-300 shadow-2xl shadow-[#534AB7]/30 hover:shadow-[#534AB7]/50 hover:scale-105 group"
            >
              Get Started Today
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="mailto:hello@slashnest.com"
              className="flex items-center gap-2 px-10 py-4 rounded-full text-base font-semibold text-white border border-white/20 hover:border-[#534AB7]/60 hover:bg-[#534AB7]/10 transition-all duration-300 group"
            >
              <Calendar size={18} className="text-[#8B5CF6]" />
              Schedule a Call
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-[#94A3B8]"
          >
            {["No lock-in contracts", "Free initial consultation", "Results guaranteed"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#534AB7]" />
                {item}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
