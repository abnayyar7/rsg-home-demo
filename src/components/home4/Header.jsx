// components/home4/Header.jsx
"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 pointer-events-none">
      {/* 1. Logo */}
      <div className="pointer-events-auto bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg">
        <Link
          href="/"
          className="font-manrope font-bold text-white tracking-tight text-xl"
        >
          RG<span className="text-blue-400">.XRAY</span>
        </Link>
      </div>

      {/* 2. Nav (Floating Pill) */}
      <nav className="pointer-events-auto hidden md:flex items-center gap-8 bg-black/50 backdrop-blur-md border border-white/10 px-8 py-3 rounded-full text-sm font-medium text-gray-300">
        <Link href="#" className="hover:text-white transition-colors">
          Technology
        </Link>
        <Link href="#" className="hover:text-white transition-colors">
          Infrastructure
        </Link>
        <Link href="#" className="hover:text-white transition-colors">
          Capital
        </Link>
      </nav>

      {/* 3. CTA */}
      <Link
        href="/contact"
        className="pointer-events-auto group flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-blue-500 hover:text-white transition-all"
      >
        Start Project{" "}
        <ArrowUpRight
          size={16}
          className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
        />
      </Link>
    </header>
  );
};

export default Header;
