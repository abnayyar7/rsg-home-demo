// components/home2/Header.jsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, Search, ChevronDown } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Solutions", hasDropdown: true },
    { name: "Projects & PPP", hasDropdown: false },
    { name: "Investors", hasDropdown: false },
    { name: "Insights", hasDropdown: false },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0B1E3B]/90 backdrop-blur-md border-b border-white/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Area */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#00C9A7] rounded-lg flex items-center justify-center text-[#0B1E3B] font-bold text-xl group-hover:scale-105 transition-transform">
            RG
          </div>
          <span className="text-white font-manrope font-bold text-xl tracking-wide">
            RADIOSURGERY{" "}
            <span className="font-light text-gray-300">GLOBAL</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group cursor-pointer">
              <span className="text-gray-200 hover:text-[#00C9A7] font-medium text-sm tracking-wide transition-colors flex items-center gap-1">
                {link.name}
                {link.hasDropdown && <ChevronDown size={14} />}
              </span>
              {/* Simple active state line */}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00C9A7] transition-all group-hover:w-full"></span>
            </div>
          ))}
        </nav>

        {/* Utility & Actions */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-white hover:text-[#00C9A7] transition-colors">
            <Search size={20} />
          </button>
          <button className="text-white hover:text-[#00C9A7] transition-colors flex items-center gap-2 text-sm">
            <Globe size={18} />
            <span>EN</span>
          </button>
          <Link
            href="/contact"
            className="bg-white text-[#0B1E3B] px-6 py-2.5 rounded-full font-bold text-sm hover:bg-[#00C9A7] hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
          >
            Partner With Us
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#0B1E3B] border-t border-white/10 p-6 flex flex-col gap-4 shadow-xl md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href="#"
                className="text-lg text-white font-medium border-b border-white/5 pb-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button className="mt-4 w-full bg-[#00C9A7] text-[#0B1E3B] py-3 rounded-lg font-bold">
              Partner With Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
