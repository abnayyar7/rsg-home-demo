"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";

// --- CONTENT CONFIGURATION ---
const SLIDES = [
  {
    id: 1,
    subtitle: "CLINICAL PRECISION",
    title: "The Future of",
    highlight: "Imaging.",
    desc: "Deploying the Hyperfine Swoop and GammaPod systems to redefine point-of-care diagnostics.",
    // Placeholder: MRI Machine / High Tech
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop",
    color: "#3B82F6", // Blue
  },
  {
    id: 2,
    subtitle: "TURNKEY INFRASTRUCTURE",
    title: "Building",
    highlight: "Megaprojects.",
    desc: "From financing to construction. We deliver national-scale cancer centers and proton therapy bunkers.",
    // Placeholder: Modern Architecture / Hospital Construction
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    color: "#10B981", // Emerald
  },
  {
    id: 3,
    subtitle: "GLOBAL INVESTMENT",
    title: "Capital for",
    highlight: "Care.",
    desc: "Structuring Public-Private Partnerships (PPP) that empower governments to upgrade healthcare sovereignty.",
    // Placeholder: Abstract Global / Network
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    color: "#F59E0B", // Amber
  },
];

const AUTOPLAY_DELAY = 6000; // ms

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left

  // Auto-play Logic
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, AUTOPLAY_DELAY);
    return () => clearInterval(timer);
  }, [index]);

  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full h-screen min-h-[700px] overflow-hidden bg-black text-white">
      {/* --- 1. BACKGROUND CAROUSEL --- */}
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={index}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Dark Overlay for Text Readability */}
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img
            src={SLIDES[index].image}
            alt={SLIDES[index].title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* --- 2. TECHNICAL HUD OVERLAY (The "Viewfinder") --- */}
      {/* Grid Lines - Static elements that make it feel like a machine interface */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="absolute left-10 top-0 bottom-0 w-px bg-white/10" />
        <div className="absolute right-10 top-0 bottom-0 w-px bg-white/10" />
        <div className="absolute top-32 left-0 right-0 h-px bg-white/10" />
        <div className="absolute bottom-32 left-0 right-0 h-px bg-white/10" />

        {/* Crosshairs */}
        <div className="absolute top-32 left-10 w-4 h-4 border-l border-t border-white/50" />
        <div className="absolute top-32 right-10 w-4 h-4 border-r border-t border-white/50" />
        <div className="absolute bottom-32 left-10 w-4 h-4 border-l border-b border-white/50" />
        <div className="absolute bottom-32 right-10 w-4 h-4 border-r border-b border-white/50" />
      </div>

      {/* --- 3. MAIN TEXT CONTENT --- */}
      <div className="relative z-30 container mx-auto px-6 h-full flex flex-col justify-center pl-16 md:pl-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-4xl"
          >
            {/* Animated Subtitle Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span
                className="h-px w-12"
                style={{ backgroundColor: SLIDES[index].color }}
              />
              <span
                className="text-sm font-mono tracking-[0.2em] uppercase font-bold"
                style={{ color: SLIDES[index].color }}
              >
                {SLIDES[index].subtitle}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-6xl md:text-8xl font-manrope font-bold leading-[1] mb-8">
              {SLIDES[index].title} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                {SLIDES[index].highlight}
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed mb-10 border-l-2 border-white/10 pl-6">
              {SLIDES[index].desc}
            </p>

            {/* CTA Button */}
            <button className="group flex items-center gap-4 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300">
              <span className="font-bold tracking-wide text-sm">
                EXPLORE CAPABILITIES
              </span>
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* --- 4. CONTROLS & PROGRESS --- */}
      <div className="absolute bottom-0 left-0 w-full z-40">
        <div className="container mx-auto px-6 flex items-end justify-between pb-10">
          {/* Slide Counter */}
          <div className="flex items-end gap-1 font-mono pl-16 md:pl-24">
            <span className="text-4xl font-bold leading-none">
              0{index + 1}
            </span>
            <span className="text-xl text-gray-500 mb-1">
              / 0{SLIDES.length}
            </span>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2 pr-10 md:pr-0">
            <button
              onClick={prevSlide}
              className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Progress Bar Line */}
        <div className="w-full h-1 bg-white/10 relative">
          <motion.div
            key={index} // Reset animation on slide change
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: AUTOPLAY_DELAY / 1000, ease: "linear" }}
            className="h-full bg-white absolute top-0 left-0"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
