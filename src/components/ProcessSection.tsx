"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Compass, Map, Palette, Code2, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Discovery",
    description: "We deep-dive into your business goals, challenges, and target audience to build a crystal-clear picture.",
    color: "#534AB7",
  },
  {
    number: "02",
    icon: Map,
    title: "Strategy",
    description: "A comprehensive digital strategy is crafted — roadmap, architecture, and success metrics defined.",
    color: "#7F77DD",
  },
  {
    number: "03",
    icon: Palette,
    title: "Design",
    description: "Stunning, user-centric interfaces designed with precision and your brand identity at the core.",
    color: "#8B5CF6",
  },
  {
    number: "04",
    icon: Code2,
    title: "Development",
    description: "Robust, scalable code written with best practices. Agile sprints ensure fast, iterative delivery.",
    color: "#3B82F6",
  },
  {
    number: "05",
    icon: Rocket,
    title: "Launch",
    description: "Thorough QA, performance optimization, and a smooth deployment to production with zero downtime.",
    color: "#06B6D4",
  },
  {
    number: "06",
    icon: TrendingUp,
    title: "Growth",
    description: "Ongoing support, analytics monitoring, and iterative improvements to continuously drive growth.",
    color: "#1D9E75",
  },
];

export default function ProcessSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-[#111827] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19] via-transparent to-[#0B0F19] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-[#534AB7] mb-4">
            How We Work
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold font-sora text-white mb-6">
            Our Process
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            A proven six-step methodology that delivers exceptional results, on time and on budget.
          </p>
        </motion.div>

        {/* Steps — Desktop horizontal */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-16 left-12 right-12 h-px">
            <div className="w-full h-full bg-gradient-to-r from-[#534AB7] via-[#06B6D4] to-[#1D9E75] opacity-30" />
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#534AB7] via-[#8B5CF6] to-[#06B6D4]"
              initial={{ width: "0%" }}
              animate={inView ? { width: "100%" } : {}}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
            />
          </div>

          <div className="grid grid-cols-6 gap-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Circle */}
                  <div
                    className="relative w-12 h-12 rounded-full flex items-center justify-center mb-8 z-10 border-2 transition-all duration-300 group-hover:scale-110"
                    style={{
                      borderColor: step.color,
                      background: `${step.color}20`,
                      boxShadow: `0 0 20px ${step.color}40`,
                    }}
                  >
                    <Icon size={18} style={{ color: step.color }} />
                  </div>

                  <div
                    className="text-xs font-bold mb-2 tracking-widest"
                    style={{ color: step.color }}
                  >
                    {step.number}
                  </div>
                  <h3 className="text-sm font-bold font-sora text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile vertical */}
        <div className="lg:hidden relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#534AB7] via-[#8B5CF6] to-[#1D9E75] opacity-30" />

          <div className="space-y-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-6 pl-0"
                >
                  <div
                    className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center border-2"
                    style={{
                      borderColor: step.color,
                      background: `${step.color}20`,
                      boxShadow: `0 0 15px ${step.color}30`,
                    }}
                  >
                    <Icon size={18} style={{ color: step.color }} />
                  </div>
                  <div className="pt-2">
                    <div className="text-xs font-bold tracking-widest mb-1" style={{ color: step.color }}>
                      {step.number}
                    </div>
                    <h3 className="text-base font-bold font-sora text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
