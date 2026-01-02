"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ScanLine, MousePointer2 } from "lucide-react";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Track mouse movement relative to the CONTAINER, not the screen
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      // UPDATED: Added 'group' to detect hover state for the cursor visibility
      // UPDATED: 'cursor-none' is applied here, so normal cursor returns immediately outside this box
      className="relative w-full h-screen min-h-[700px] overflow-hidden bg-[#050505] cursor-none group"
    >
      {/* --- LAYER 1: THE BLUEPRINT (Base) --- */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div
          className="absolute inset-0 opacity-40 grayscale contrast-150"
          style={{
            backgroundImage: `url('/home1/hero.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "invert(1) sepia(1) hue-rotate(180deg) saturate(0)",
          }}
        />
        <div className="absolute inset-0 bg-[#050505]/80" />

        {/* Grid Texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(#3B82F6 1px, transparent 1px), linear-gradient(90deg, #3B82F6 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* --- LAYER 2: THE REALITY (Revealed by X-Ray) --- */}
      <motion.div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          // Mask moves based on relative coordinates
          maskImage: `radial-gradient(circle 250px at ${mousePosition.x}px ${mousePosition.y}px, black 100%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(circle 250px at ${mousePosition.x}px ${mousePosition.y}px, black 100%, transparent 100%)`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('/home1/hero.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />
      </motion.div>

      {/* --- 3. THE CURSOR (Custom UI follower) --- */}
      {/* CRITICAL FIXES:
          1. Changed 'fixed' to 'absolute'. This ensures it scrolls WITH the page.
          2. Added 'opacity-0 group-hover:opacity-100'. This hides it instantly when you leave the hero.
      */}
      <motion.div
        className="absolute top-0 left-0 z-50 pointer-events-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        animate={{ x: mousePosition.x - 40, y: mousePosition.y - 40 }}
        transition={{ type: "tween", ease: "linear", duration: 0 }}
      >
        {/* The Scanning Circle Ring */}
        <div className="w-20 h-20 border border-white/50 rounded-full animate-spin-slow flex items-center justify-center backdrop-blur-sm shadow-[0_0_15px_rgba(59,130,246,0.5)]">
          <ScanLine size={16} className="text-white opacity-80" />
        </div>
        <div className="absolute top-full mt-2 text-[10px] font-mono text-white bg-black/80 px-2 py-1 rounded border border-white/10">
          SCANNING
        </div>
      </motion.div>

      {/* --- 4. CONTENT (Overlay) --- */}
      <div className="relative z-20 container mx-auto px-8 h-full flex flex-col justify-center pointer-events-none">
        <div className="max-w-4xl pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="px-3 py-1 border border-blue-500/50 rounded-full text-blue-400 text-xs font-mono uppercase tracking-widest bg-blue-500/10">
                Visualizing The Future
              </span>
            </div>

            <h1 className="text-6xl md:text-9xl font-manrope font-bold text-white mb-8 tracking-tighter mix-blend-difference">
              Vision to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Reality.
              </span>
            </h1>

            <p className="text-xl text-gray-300 max-w-lg leading-relaxed mb-10 mix-blend-difference">
              We bring the unseen into focus. From architectural blueprints to
              live proton beam centers.
              <span className="block mt-4 text-sm text-gray-500 font-mono flex items-center">
                <MousePointer2 className="inline w-4 h-4 mr-2" />
                Hover to inspect infrastructure
              </span>
            </p>

            <div className="flex gap-6">
              <Stat label="Project Pipeline" value="$1.2B" />
              <Stat label="Active Sites" value="15+" />
              <Stat label="Technology Partners" value="08" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ label, value }) => (
  <div>
    <div className="text-3xl font-bold text-white mb-1">{value}</div>
    <div className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">
      {label}
    </div>
  </div>
);

export default Hero;
