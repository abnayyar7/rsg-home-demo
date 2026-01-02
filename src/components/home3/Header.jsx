// components/home3/Header.jsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Activity } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Systems", href: "#" },
    { name: "Projects", href: "#" },
    { name: "Capital", href: "#" },
  ];

  return (
    <>
      <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        {/* The Capsule Container - Pointer events auto enables clicking inside */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`pointer-events-auto flex items-center gap-2 p-2 rounded-full border transition-all duration-500 ${
            isScrolled
              ? "bg-[#0F172A]/90 backdrop-blur-xl border-white/20 shadow-2xl"
              : "bg-white/10 backdrop-blur-md border-white/10"
          }`}
        >
          {/* 1. Logo (Circular) */}
          <Link
            href="/"
            className="flex items-center justify-center w-10 h-10 bg-white rounded-full text-[#0F172A] hover:scale-105 transition-transform"
          >
            <span className="font-bold text-xs tracking-tighter">RG</span>
          </Link>

          {/* 2. Navigation (Hidden on Mobile) */}
          <nav className="hidden md:flex items-center px-4 gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </nav>

          {/* 3. Divider */}
          <div className="hidden md:block w-px h-6 bg-white/20 mx-1" />

          {/* 4. Action Button */}
          <Link
            href="/contact"
            className="hidden md:flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all"
          >
            Partner
            <ArrowRight size={14} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-white bg-white/10 rounded-full"
          >
            <Menu size={20} />
          </button>
        </motion.div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#0F172A] flex flex-col items-center justify-center p-6"
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-8 right-8 text-white/50 hover:text-white"
            >
              <X size={32} />
            </button>
            <nav className="flex flex-col gap-8 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-4xl font-thin text-white hover:text-blue-500 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-8 text-lg font-bold text-blue-400 border border-blue-500/30 px-8 py-3 rounded-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Partner With Us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
