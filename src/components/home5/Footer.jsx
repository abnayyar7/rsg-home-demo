// components/home6/Footer.jsx
import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-white py-12 border-t border-white/5">
      <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Left */}
        <div className="flex flex-col gap-2">
          <span className="font-manrope font-bold text-xl tracking-tight">
            RG.DIAGONAL
          </span>
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">
            © {new Date().getFullYear()} Radiosurgery Global.
          </p>
        </div>

        {/* Right (Links) */}
        <div className="flex gap-12 text-sm font-bold uppercase tracking-widest">
          <Link href="#" className="hover:text-blue-500 transition-colors">
            Privacy
          </Link>
          <Link href="#" className="hover:text-blue-500 transition-colors">
            Terms
          </Link>
          <Link href="#" className="hover:text-blue-500 transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
