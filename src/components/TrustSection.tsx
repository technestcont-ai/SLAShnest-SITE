"use client";

import { useRef } from "react";
import { motion, useInView, animate } from "framer-motion";
import { useEffect, useState } from "react";

const clients = [
  "ACME Corp", "TechFlow", "NovaSys", "DataEdge", "CloudPeak", "InnovateCo",
];

const stats = [
  { value: 150, suffix: "+", label: "Projects Completed", color: "#534AB7" },
  { value: 98, suffix: "%", label: "Client Satisfaction", color: "#8B5CF6" },
  { value: 25, suffix: "+", label: "Countries Served", color: "#06B6D4" },
  { value: 40, suffix: "+", label: "Team Experts", color: "#1D9E75" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.0, 0.0, 0.58, 1.0],
      onUpdate: (v) => setCount(Math.round(v)),
    });
    return controls.stop;
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function TrustSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-[#0B0F19] relative overflow-hidden">
      {/* Subtle gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#534AB7]/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-[#534AB7] mb-4">
            Our Clients
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold font-sora text-white">
            Trusted by forward-thinking businesses
          </h2>
        </motion.div>

        {/* Client Logos */}
        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-20"
        >
          {clients.map((client) => (
            <motion.div
              key={client}
              variants={fadeUpVariants}
              className="flex items-center justify-center px-6 py-5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/15 hover:bg-white/[0.06] transition-all duration-300 group"
            >
              <span className="text-sm font-semibold text-[#94A3B8]/60 group-hover:text-[#94A3B8] transition-colors tracking-wide">
                {client}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariants}
              className="relative group"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                style={{ background: `${stat.color}20` }}
              />
              <div className="relative p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] group-hover:border-opacity-50 transition-all duration-300 text-center"
                style={{ "--glow": stat.color } as React.CSSProperties}
              >
                <div
                  className="text-4xl lg:text-5xl font-bold font-sora mb-2"
                  style={{ color: stat.color }}
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-[#94A3B8] font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
