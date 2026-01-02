// components/home4/Footer.jsx
import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-white border-t border-white/10 py-12 font-mono text-xs">
      <div className="container mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Left: Identity */}
          <div className="max-w-xs">
            <h3 className="text-base font-bold text-white mb-4 font-manrope">
              Radiosurgery Global
            </h3>
            <p className="text-gray-500 leading-relaxed">
              System ID: RG-XRAY-V5 <br />
              Status: All Systems Nominal <br />
              Encryption: 256-bit
            </p>
          </div>

          {/* Middle: Links */}
          <div className="flex gap-20">
            <div className="flex flex-col gap-3">
              <span className="text-gray-600 mb-2">DIRECTORY</span>
              <Link href="#" className="hover:text-blue-400">
                -&gt; Clinical Systems
              </Link>
              <Link href="#" className="hover:text-blue-400">
                -&gt; Infrastructure
              </Link>
              <Link href="#" className="hover:text-blue-400">
                -&gt; Capital Markets
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-gray-600 mb-2">ACCESS</span>
              <Link href="#" className="hover:text-blue-400">
                -&gt; Partner Login
              </Link>
              <Link href="#" className="hover:text-blue-400">
                -&gt; Investor Data Room
              </Link>
              <Link href="#" className="hover:text-blue-400">
                -&gt; Employee Portal
              </Link>
            </div>
          </div>

          {/* Right: Newsletter */}
          <div>
            <span className="text-gray-600 mb-4 block">SUBSCRIBE TO LOGS</span>
            <div className="flex border-b border-white/20 pb-2">
              <input
                type="email"
                placeholder="user@domain.com"
                className="bg-transparent border-none outline-none text-white placeholder-gray-700 w-48"
              />
              <button className="text-blue-400 hover:text-white">ENTER</button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-gray-700 flex justify-between">
          <p>© 2024 RG. All rights reserved.</p>
          <p>Designed for Precision.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
