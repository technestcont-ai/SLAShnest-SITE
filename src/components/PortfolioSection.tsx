"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "FinanceFlow App",
    category: "Web Application",
    description: "A comprehensive financial management platform with real-time analytics and AI-powered insights for enterprise clients.",
    gradient: "from-[#534AB7] to-[#8B5CF6]",
    tag: "FinTech",
  },
  {
    title: "MedTrack Platform",
    category: "Healthcare Software",
    description: "End-to-end patient management system that streamlined operations for a network of 200+ clinics.",
    gradient: "from-[#06B6D4] to-[#3B82F6]",
    tag: "HealthTech",
  },
  {
    title: "RetailPOS Pro",
    category: "POS System",
    description: "A next-generation point-of-sale system deployed across 500+ retail locations with inventory automation.",
    gradient: "from-[#1D9E75] to-[#06B6D4]",
    tag: "Retail",
  },
  {
    title: "AutomateHQ",
    category: "AI Automation",
    description: "Intelligent business process automation platform that reduced operational overhead by 60% for a Fortune 500 client.",
    gradient: "from-[#8B5CF6] to-[#534AB7]",
    tag: "AI / Automation",
  },
  {
    title: "BrandStudio",
    category: "Brand & Design",
    description: "Complete brand identity overhaul and digital presence strategy for a leading consumer goods company.",
    gradient: "from-[#3B82F6] to-[#8B5CF6]",
    tag: "Branding",
  },
  {
    title: "CloudSync ERP",
    category: "Enterprise Software",
    description: "Scalable ERP system integrating supply chain, finance, and HR modules for a multinational corporation.",
    gradient: "from-[#534AB7] to-[#06B6D4]",
    tag: "Enterprise",
  },
];

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function PortfolioSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="portfolio" className="py-24 lg:py-32 bg-[#0B0F19] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#534AB7]/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-[#534AB7] mb-4">
            Our Work
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold font-sora text-white mb-6">
            Featured Projects
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            A selection of our most impactful work — each project a story of transformation.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={fadeUpVariants}
              className="group relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06] hover:border-white/20 transition-all duration-500 cursor-pointer"
            >
              {/* Gradient background */}
              <div
                className={`relative h-48 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}
              >
                {/* Inner pattern */}
                <div className="absolute inset-0 opacity-30">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id={`dots-${project.title}`} width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1" fill="white" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#dots-${project.title})`} />
                  </svg>
                </div>

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-black/40 backdrop-blur-sm text-white border border-white/20">
                    {project.tag}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-40 transition-opacity duration-500`} />

                {/* Arrow icon on hover */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                  <ArrowUpRight size={14} className="text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-xs text-[#94A3B8] mb-2 tracking-wide">{project.category}</p>
                <h3 className="text-lg font-bold font-sora text-white mb-3 group-hover:text-[#8B5CF6] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">{project.description}</p>
                <a
                  href="#contact"
                  className="text-sm font-semibold text-[#534AB7] group-hover:text-[#8B5CF6] transition-colors flex items-center gap-1 hover:gap-2"
                >
                  View Case Study →
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
