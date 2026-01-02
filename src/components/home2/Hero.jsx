// components/home2/Hero.jsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Activity,
  Building2,
  TrendingUp,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

const Hero = () => {
  // STATE: false = Abstract Design, true = MRI/High-Vis Design
  const [isMriMode, setIsMriMode] = useState(false);

  return (
    // FIX 1: Changed 'h-screen' to 'min-h-screen' and 'overflow-hidden' to 'relative'.
    // This ensures that if the content is tall, the section grows instead of clipping/overlapping.
    <section className="relative w-full min-h-screen flex items-center bg-[#0B1E3B] overflow-x-hidden">
      {/* --- DESIGN TOGGLE SWITCH --- */}
      <div className="absolute bottom-10 right-10 z-50 flex items-center gap-3 bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20">
        <span
          className={`text-xs font-bold ${
            !isMriMode ? "text-[#00C9A7]" : "text-gray-400"
          }`}
        >
          Abstract
        </span>
        <button
          onClick={() => setIsMriMode(!isMriMode)}
          className="text-white hover:text-[#00C9A7] transition-colors"
        >
          {isMriMode ? (
            <ToggleRight size={32} className="text-[#00C9A7]" />
          ) : (
            <ToggleLeft size={32} />
          )}
        </button>
        <span
          className={`text-xs font-bold ${
            isMriMode ? "text-[#00C9A7]" : "text-gray-400"
          }`}
        >
          MRI High-Vis
        </span>
      </div>

      {/* --- BACKGROUND LAYERS --- */}

      {/* 1. Video Layer */}
      <div className="absolute inset-0 z-0 transition-all duration-700 ease-in-out">
        <video
          key={isMriMode ? "mri" : "abstract"}
          autoPlay
          loop
          muted
          playsInline
          className={`w-full h-full object-cover transition-all duration-700 ${
            isMriMode
              ? "grayscale-[30%] brightness-[100%]"
              : "opacity-50 grayscale-0 brightness-100"
          }`}
        >
          <source
            src={
              isMriMode
                ? "/videos/mri-hero.mp4"
                : "https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4"
            }
            type="video/mp4"
          />
        </video>
      </div>

      {/* 2. Overlays */}
      {isMriMode ? (
        <>
          <div className="absolute inset-0 bg-[#0B1E3B] mix-blend-multiply opacity-40 z-0 transition-opacity duration-700" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E3B] via-[#0B1E3B]/60 to-transparent z-0 transition-opacity duration-700" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E3B] via-[#0B1E3B]/80 to-[#0B1E3B]/40 z-0 transition-opacity duration-700" />
      )}

      {/* 3. Ambient Glow */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#00C9A7] rounded-full mix-blend-screen filter blur-[120px] opacity-20 z-0 animate-pulse" />

      {/* --- CONTENT LAYER --- */}
      {/* FIX 2: Added 'pb-32' (Padding Bottom 8rem). 
          This forces a safe zone at the bottom so cards never touch the Scroll Indicator. 
          Changed 'pt-20' to 'py-32' for balanced vertical spacing. 
      */}
      <div className="container mx-auto px-6 relative z-20 py-32">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 border border-[#00C9A7]/30 rounded-full bg-[#00C9A7]/10 text-[#00C9A7] text-xs font-bold tracking-wider uppercase mb-6 backdrop-blur-md">
              Global Healthcare Infrastructure
            </span>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6 font-manrope">
              Precision Technology. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C9A7] to-white">
                Global Scale.
              </span>
            </h1>

            <p className="text-lg text-gray-100 max-w-xl leading-relaxed mb-10 font-light drop-shadow-md">
              We bridge the gap between advanced medical innovation and
              accessible care. From turnkey hospital development to portable
              diagnostic distribution.
            </p>
          </motion.div>

          {/* Cards Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <IntentCard
              icon={<Activity className="text-[#00C9A7]" size={24} />}
              title="For Clinicians"
              desc="Explore advanced imaging & oncology devices."
              linkText="View Solutions"
            />

            <IntentCard
              icon={<Building2 className="text-[#00C9A7]" size={24} />}
              title="For Governments"
              desc="Turnkey hospital & PPP development models."
              linkText="Infrastructure"
            />

            <IntentCard
              icon={<TrendingUp className="text-[#00C9A7]" size={24} />}
              title="For Investors"
              desc="Financial models & asset performance."
              linkText="Investor Hub"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* FIX 3: Moved slightly lower (bottom-6) and ensured it sits on top of everything else 
          using z-30, though padding should prevent overlap now. 
      */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2 z-30 pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-widest font-semibold">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
      </motion.div>
    </section>
  );
};

// Card Component (Unchanged)
const IntentCard = ({ icon, title, desc, linkText }) => (
  <div className="group relative overflow-hidden bg-[#0B1E3B]/60 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer hover:border-[#00C9A7]/50 hover:shadow-[0_0_30px_rgba(0,201,167,0.15)]">
    <div className="absolute inset-0 bg-gradient-to-br from-[#00C9A7]/0 to-[#00C9A7]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10">
      <div className="mb-4 bg-white/5 w-12 h-12 rounded-lg flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:bg-[#00C9A7] group-hover:text-[#0B1E3B] transition-all duration-300">
        <span className="group-hover:text-[#0B1E3B] text-[#00C9A7] transition-colors">
          {icon}
        </span>
      </div>
      <h3 className="text-white font-bold text-lg mb-2 font-manrope">
        {title}
      </h3>
      <p className="text-gray-300 text-sm mb-4 leading-snug">{desc}</p>
      <div className="flex items-center gap-2 text-[#00C9A7] text-sm font-bold tracking-wide group-hover:translate-x-2 transition-transform">
        {linkText} <ArrowRight size={16} />
      </div>
    </div>
  </div>
);

export default Hero;
