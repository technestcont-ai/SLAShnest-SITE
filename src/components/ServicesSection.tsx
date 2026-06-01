"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2, Search, Brain, Settings, CreditCard,
  TrendingUp, Layers, Terminal
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Modern, performant web applications built with cutting-edge technologies tailored for your business.",
    color: "#534AB7",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Data-driven SEO strategies that improve rankings, drive organic traffic, and grow your digital presence.",
    color: "#8B5CF6",
  },
  {
    icon: Brain,
    title: "AI Automation",
    description: "Harness the power of AI to automate workflows, enhance decision-making, and unlock new efficiencies.",
    color: "#06B6D4",
  },
  {
    icon: Settings,
    title: "Business Automation",
    description: "Streamline operations with smart automation solutions that eliminate bottlenecks and reduce costs.",
    color: "#3B82F6",
  },
  {
    icon: CreditCard,
    title: "POS Systems",
    description: "Custom point-of-sale solutions designed for retail and hospitality — fast, reliable, and scalable.",
    color: "#1D9E75",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Full-funnel digital marketing campaigns that generate leads, build awareness, and drive conversions.",
    color: "#8B5CF6",
  },
  {
    icon: Layers,
    title: "Brand Strategy",
    description: "Comprehensive brand development that positions your business for long-term success and recognition.",
    color: "#534AB7",
  },
  {
    icon: Terminal,
    title: "Software Development",
    description: "Bespoke software solutions engineered to solve complex business problems with precision and scale.",
    color: "#06B6D4",
  },
];

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="services" className="py-24 lg:py-32 bg-[#111827] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-[#534AB7]/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19] via-transparent to-[#0B0F19] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-[#534AB7] mb-4">
            What We Do
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold font-sora text-white mb-6">
            Our Services
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            End-to-end digital solutions crafted to accelerate your business growth and competitive advantage.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={fadeUpVariants}
                className="group relative p-6 rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] hover:border-[#534AB7]/50 hover:bg-white/[0.06] transition-all duration-300 cursor-pointer"
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"
                  style={{ background: `${service.color}15` }}
                />

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${service.color}20` }}
                >
                  <Icon size={22} style={{ color: service.color }} />
                </div>

                <h3 className="text-base font-semibold font-sora text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="text-sm font-medium group-hover:text-white text-[#94A3B8] transition-colors flex items-center gap-1"
                  style={{ color: service.color }}
                >
                  Learn More →
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
