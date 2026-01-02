// components/home6/Hero.jsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// --- UPDATED CONFIGURATION ---
const SLIDES = [
  {
    id: 1,
    // LAYOUT A: Content Top-Left / Image Bottom-Right
    category: "Advanced Technology",
    title: "Precision in Every Proton.",
    // Shorter, sharper text to fit the triangle
    description:
      "Deploying the world's most advanced particle therapy systems.",
    // Image chosen for BOTTOM-RIGHT subject (Machine)
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop",
    imagePosition: "object-right-bottom", // Focus on bottom right
    themeColor: "bg-blue-600",
    textColor: "text-blue-400",
  },
  {
    id: 2,
    // LAYOUT B: Image Top-Left / Content Bottom-Right
    category: "Global Infrastructure",
    title: "Building the Future.",
    description:
      "From architectural planning to turnkey hospital construction.",
    // Image chosen for TOP-LEFT subject (Building Skyward view)
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    imagePosition: "object-left-top", // Focus on top left
    themeColor: "bg-emerald-600",
    textColor: "text-emerald-400",
  },
  {
    id: 3,
    // LAYOUT A: Content Top-Left / Image Bottom-Right
    category: "Strategic Capital",
    title: "Funding Innovation.",
    description: "Structuring PPPs to unlock access to life-saving care.",
    // Image chosen for BOTTOM-RIGHT subject (Handshake/Meeting)
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop",
    imagePosition: "object-center",
    themeColor: "bg-amber-600",
    textColor: "text-amber-400",
  },
];

const AUTOPLAY_DELAY = 6000;

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, AUTOPLAY_DELAY);
    return () => clearInterval(timer);
  }, []);

  const isLayoutA = currentSlide % 2 === 0;
  const slide = SLIDES[currentSlide];

  // DIAGONAL CLIP PATHS
  // Clip 1: Top-Left Triangle
  const clipTL = "polygon(0 0, 100% 0, 0 100%)";
  // Clip 2: Bottom-Right Triangle
  const clipBR = "polygon(100% 0, 100% 100%, 0 100%)";

  return (
    <section className="relative w-full h-screen min-h-[700px] overflow-hidden bg-[#050505]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {/* --- TOP-LEFT TRIANGLE --- */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none md:pointer-events-auto"
            style={{ clipPath: clipTL }}
          >
            {isLayoutA ? (
              // If Layout A: Content is here (in the wide top-left corner)
              <ContentPanel slide={slide} position="tl" />
            ) : (
              // If Layout B: Image is here
              <ImagePanel slide={slide} />
            )}
          </div>

          {/* --- BOTTOM-RIGHT TRIANGLE --- */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none md:pointer-events-auto"
            style={{ clipPath: clipBR }}
          >
            {isLayoutA ? (
              // If Layout A: Image is here
              <ImagePanel slide={slide} />
            ) : (
              // If Layout B: Content is here (in the wide bottom-right corner)
              <ContentPanel slide={slide} position="br" />
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* --- Progress Indicators --- */}
      <div className="absolute bottom-10 left-10 md:left-20 flex gap-3 z-50">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1 transition-all duration-500 rounded-full ${
              index === currentSlide
                ? `${slide.themeColor} w-12`
                : "bg-white/20 w-4 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

// --- CONTENT COMPONENT ---
const ContentPanel = ({ slide, position }) => {
  // CRITICAL FIX: Safe Zone Positioning
  // We use flexbox alignment to force content into the "fat" part of the triangle.
  // TL: Align Top-Left. BR: Align Bottom-Right.

  const alignClass =
    position === "tl"
      ? "justify-start items-start pt-32 pl-8 md:pl-20" // Top-Left Safe Zone
      : "justify-end items-end pb-32 pr-8 md:pr-20 text-right"; // Bottom-Right Safe Zone

  return (
    <div
      className={`absolute inset-0 bg-[#0A0A0A] flex flex-col ${alignClass} p-12`}
    >
      <motion.div
        initial={{ opacity: 0, x: position === "tl" ? -30 : 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        // Constrain width so it doesn't hit the diagonal
        className={`max-w-md md:max-w-xl z-20 ${
          position === "br" ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`flex items-center gap-3 mb-6 ${slide.textColor} ${
            position === "br" ? "flex-row-reverse" : ""
          }`}
        >
          <span className={`w-8 h-1 ${slide.themeColor}`} />
          <span className="text-xs font-mono uppercase tracking-widest font-bold">
            {slide.category}
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-manrope font-black text-white mb-6 leading-[0.95] tracking-tighter">
          {slide.title}
        </h1>

        <p className="text-lg text-gray-400 leading-relaxed mb-10 font-medium">
          {slide.description}
        </p>

        <button
          className={`group flex items-center gap-3 px-6 py-3 border border-white/20 rounded-full text-white text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-black hover:border-white transition-all ${
            position === "br" ? "flex-row-reverse" : ""
          }`}
        >
          Explore <ArrowUpRight size={16} />
        </button>
      </motion.div>
    </div>
  );
};

// --- IMAGE COMPONENT ---
const ImagePanel = ({ slide }) => (
  <div className="absolute inset-0 bg-gray-900">
    <div className="absolute inset-0 bg-black/20 mix-blend-multiply z-10" />
    <motion.img
      initial={{ scale: 1.1 }}
      animate={{ scale: 1 }}
      transition={{ duration: 6, ease: "linear" }}
      src={slide.image}
      alt={slide.title}
      // Use 'object-cover' combined with the specific position prop to show the best part of image
      className={`absolute inset-0 w-full h-full object-cover ${
        slide.imagePosition || "object-center"
      }`}
    />
  </div>
);

export default Hero;
