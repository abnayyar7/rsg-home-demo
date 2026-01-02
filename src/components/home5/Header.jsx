// components/home6/Header.jsx
"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 p-8 mix-blend-difference text-white">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <Link
          href="/"
          className="font-manrope font-black text-2xl tracking-tighter"
        >
          RG<span className="text-blue-500">.DIAGONAL</span>
        </Link>

        {/* Nav & CTA */}
        <div className="flex items-center gap-12">
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest">
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Systems
            </Link>
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Projects
            </Link>
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Capital
            </Link>
          </nav>
          <Link
            href="/contact"
            className="flex items-center gap-2 border border-white/20 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-black hover:border-white transition-all"
          >
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
