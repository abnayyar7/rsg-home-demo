// components/home4/Footer.jsx
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#111] text-white pt-24 pb-12">
      <div className="container mx-auto px-8">
        {/* Top: Big Statement */}
        <div className="border-b border-white/10 pb-20 mb-20">
          <h2 className="text-5xl md:text-8xl font-manrope font-bold leading-[0.9] tracking-tighter mb-10">
            Precision <br />
            <span className="text-gray-600">Meets Scale.</span>
          </h2>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <p className="max-w-md text-gray-400 text-lg">
              We are the bridge between medical innovation and global healthcare
              access.
            </p>
            <Link
              href="/contact"
              className="group bg-white text-black px-10 py-5 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-gray-200 transition-colors"
            >
              Work With Us{" "}
              <ArrowUpRight className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Middle: Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <FooterCol title="Systems">
            <Link href="#">Hyperfine Swoop</Link>
            <Link href="#">GammaPod</Link>
            <Link href="#">Proton Therapy</Link>
            <Link href="#">Radformation</Link>
          </FooterCol>

          <FooterCol title="Infrastructure">
            <Link href="#">Turnkey Hospitals</Link>
            <Link href="#">Facility Shielding</Link>
            <Link href="#">PPP Financing</Link>
            <Link href="#">Advisory</Link>
          </FooterCol>

          <FooterCol title="Company">
            <Link href="#">About RG</Link>
            <Link href="#">Leadership</Link>
            <Link href="#">Careers</Link>
            <Link href="#">Press & News</Link>
          </FooterCol>

          <FooterCol title="Connect">
            <div className="flex gap-4">
              <a href="#" className="hover:text-gray-400">
                <Linkedin />
              </a>
              <a href="#" className="hover:text-gray-400">
                <Twitter />
              </a>
              <a href="#" className="hover:text-gray-400">
                <Instagram />
              </a>
            </div>
            <p className="mt-4 text-gray-500 text-sm">
              London • Singapore • Berlin • Dubai
            </p>
          </FooterCol>
        </div>

        {/* Bottom: Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Radiosurgery Global.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <Link href="#">Privacy</Link>
            <Link href="#">Cookies</Link>
            <Link href="#">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Helper for Footer Columns
const FooterCol = ({ title, children }) => (
  <div className="flex flex-col gap-4">
    <h4 className="text-xs font-bold uppercase text-gray-500 tracking-widest mb-2">
      {title}
    </h4>
    <div className="flex flex-col gap-3 text-sm font-medium text-gray-300">
      {children}
    </div>
  </div>
);

export default Footer;
