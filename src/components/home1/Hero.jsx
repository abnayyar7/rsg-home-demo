// components/home4/Hero.jsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Scan, Building2, Briefcase } from "lucide-react";

// --- DATA CONFIGURATION ---
const PANELS = [
  {
    id: "tech",
    label: "Advanced Diagnostics",
    title: "Precision Technology",
    desc: "Distributing the world's most advanced portable MRI and Proton Beam systems.",
    icon: <Scan size={32} />,
    image:
      "https://images.unsplash.com/photo-1579684385180-16f93663af34?q=80&w=2070&auto=format&fit=crop", // MRI/Blue Tone
    color: "bg-blue-600",
  },
  {
    id: "build",
    label: "Turnkey Development",
    title: "Global Infrastructure",
    desc: "End-to-end hospital construction, shielding, and facility management.",
    icon: <Building2 size={32} />,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop", // Building/White Tone
    color: "bg-emerald-600",
  },
  {
    id: "fund",
    label: "PPP & Investment",
    title: "Strategic Capital",
    desc: "Structuring Public-Private Partnerships to enable national healthcare sovereignty.",
    icon: <Briefcase size={32} />,
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop", // Finance/Dark Tone
    color: "bg-amber-600",
  },
];

const Hero = () => {
  // Default to middle panel open on load
  const [activePanel, setActivePanel] = useState("build");

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex flex-col md:flex-row">
      {PANELS.map((panel) => {
        const isActive = activePanel === panel.id;

        return (
          <motion.div
            key={panel.id}
            layout
            onHoverStart={() => setActivePanel(panel.id)}
            onClick={() => setActivePanel(panel.id)} // For mobile tap
            className="relative h-[33vh] md:h-full border-b md:border-b-0 md:border-r border-white/10 overflow-hidden cursor-pointer group"
            // ANIMATION LOGIC:
            // Desktop: Flex grow based on active state (Expand width)
            // Mobile: Standard height, but could be tweaked
            animate={{
              flex: isActive ? 3 : 1,
              opacity: isActive ? 1 : 0.6,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
          >
            {/* 1. Background Image (Darkened) */}
            <div className="absolute inset-0 z-0">
              <div
                className={`absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700 ${
                  isActive ? "bg-black/20" : "bg-black/60"
                }`}
              />
              <img
                src={panel.image}
                alt={panel.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
            </div>

            {/* 2. Vertical Label (Visible when collapsed) */}
            {!isActive && (
              <div className="absolute inset-0 z-10 flex items-center justify-center">
                <div className="md:-rotate-90 whitespace-nowrap">
                  <h3 className="text-2xl font-bold text-white uppercase tracking-[0.2em] opacity-80 group-hover:opacity-100 transition-opacity flex items-center gap-4">
                    <span className="md:rotate-90">{panel.icon}</span>
                    {panel.label}
                  </h3>
                </div>
              </div>
            )}

            {/* 3. Expanded Content (Visible when active) */}
            <div
              className={`absolute inset-0 z-20 p-10 md:p-20 flex flex-col justify-end transition-opacity duration-500 ${
                isActive ? "opacity-100 delay-200" : "opacity-0"
              }`}
            >
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: isActive ? 0 : 20 }}
              >
                {/* Icon Bubble */}
                <div
                  className={`w-16 h-16 rounded-full ${panel.color} flex items-center justify-center text-white mb-6 shadow-xl`}
                >
                  {panel.icon}
                </div>

                <h2 className="text-4xl md:text-7xl font-manrope font-bold text-white mb-6 leading-tight">
                  {panel.title}
                </h2>
                <p className="text-lg text-gray-200 max-w-lg mb-8 leading-relaxed border-l-2 border-white/30 pl-6">
                  {panel.desc}
                </p>

                <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-white hover:underline decoration-2 underline-offset-8">
                  Explore Capability <ArrowUpRight size={18} />
                </button>
              </motion.div>
            </div>
          </motion.div>
        );
      })}
    </section>
  );
};

export default Hero;
