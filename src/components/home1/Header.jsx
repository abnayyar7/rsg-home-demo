// components/home4/Header.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 mix-blend-difference text-white">
      <div className="flex justify-between items-center px-8 py-6">
        {/* 1. Logo (Pure Text for Editorial Look) */}
        <Link href="/" className="z-50">
          <span className="font-manrope font-black text-2xl tracking-tighter">
            RG<span className="text-gray-400">.GLOBAL</span>
          </span>
        </Link>

        {/* 2. Center Nav (Hidden on Mobile) */}
        <nav className="hidden md:flex items-center gap-12 absolute left-1/2 -translate-x-1/2">
          {["Clinical", "Infrastructure", "Capital"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-sm font-bold uppercase tracking-widest hover:opacity-50 transition-opacity"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* 3. Actions */}
        <div className="flex items-center gap-6 z-50">
          <Link
            href="/contact"
            className="hidden md:flex items-center gap-2 text-xs font-bold uppercase border-b border-white pb-1 hover:text-gray-400 hover:border-gray-400 transition-all"
          >
            Get In Touch <ArrowUpRight size={14} />
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-black transition-all"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Full Screen Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black text-white flex items-center justify-center z-40">
          <div className="flex flex-col gap-6 text-center">
            {["Clinical", "Infrastructure", "Capital", "Insights"].map(
              (item) => (
                <h2
                  key={item}
                  className="text-5xl font-bold hover:text-gray-500 cursor-pointer"
                >
                  {item}
                </h2>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
