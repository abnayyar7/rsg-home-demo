// components/home3/Footer.jsx
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Cpu, MapPin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-white/10 font-mono">
      {/* 1. Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 border-b border-white/10">
        {/* CELL 1: Brand & Identity */}
        <div className="p-8 md:p-12 flex flex-col justify-between h-full min-h-[300px]">
          <div>
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
              <span className="font-bold text-xl">RG</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Engineering the financial and physical infrastructure for the next
              century of oncology care.
            </p>
          </div>
          <div className="text-[10px] uppercase text-gray-600 tracking-widest mt-8">
            Ref: RG-SYS-2024
          </div>
        </div>

        {/* CELL 2: Strategic Links */}
        <div className="p-8 md:p-12 flex flex-col">
          <span className="text-xs text-blue-500 uppercase tracking-widest mb-8 flex items-center gap-2">
            <Cpu size={14} /> Systems
          </span>
          <ul className="space-y-6">
            <li>
              <Link
                href="#"
                className="text-lg hover:text-blue-500 transition-colors flex items-center justify-between group"
              >
                Hyperfine Swoop{" "}
                <ArrowUpRight
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  size={16}
                />
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-lg hover:text-blue-500 transition-colors flex items-center justify-between group"
              >
                GammaPod{" "}
                <ArrowUpRight
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  size={16}
                />
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-lg hover:text-blue-500 transition-colors flex items-center justify-between group"
              >
                Proton Therapy{" "}
                <ArrowUpRight
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  size={16}
                />
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-lg hover:text-blue-500 transition-colors flex items-center justify-between group"
              >
                Turnkey Projects{" "}
                <ArrowUpRight
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  size={16}
                />
              </Link>
            </li>
          </ul>
        </div>

        {/* CELL 3: Global Presence */}
        <div className="p-8 md:p-12 flex flex-col">
          <span className="text-xs text-blue-500 uppercase tracking-widest mb-8 flex items-center gap-2">
            <MapPin size={14} /> Locations
          </span>
          <div className="space-y-8">
            <div>
              <h4 className="text-sm font-bold text-white mb-2">EMEA HQ</h4>
              <p className="text-sm text-gray-400">London, United Kingdom</p>
              <p className="text-xs text-gray-600 mt-1">
                10 Downing St, Westminster
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-2">APAC Hub</h4>
              <p className="text-sm text-gray-400">Singapore</p>
              <p className="text-xs text-gray-600 mt-1">
                Marina Bay Financial Ctr
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-2">
                Technical Ops
              </h4>
              <p className="text-sm text-gray-400">Berlin, Germany</p>
            </div>
          </div>
        </div>

        {/* CELL 4: CTA & Newsletter */}
        <div className="p-8 md:p-12 flex flex-col bg-[#0F172A]">
          <span className="text-xs text-blue-500 uppercase tracking-widest mb-8 flex items-center gap-2">
            <Mail size={14} /> Intelligence
          </span>
          <h3 className="text-2xl font-bold text-white mb-6">
            Get the clinical blueprint.
          </h3>
          <form className="mt-auto">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-transparent border-b border-white/20 pb-2 text-white placeholder-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
            />
            <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded text-xs font-bold uppercase tracking-widest transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* 2. Bottom Technical Bar */}
      <div className="px-6 md:px-12 py-4 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-wider text-gray-600">
        <div className="flex gap-6">
          <span>Status: Operational</span>
          <span>Latency: 24ms</span>
        </div>
        <div className="flex gap-6 mt-2 md:mt-0">
          <Link href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Terms of Service
          </Link>
          <span>© 2024 Radiosurgery Global</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
