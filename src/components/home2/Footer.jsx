// components/home2/Footer.jsx
import React from "react";
import Link from "next/link";
import { Linkedin, Twitter, Youtube, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0B1E3B] text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#00C9A7] rounded-md flex items-center justify-center text-[#0B1E3B] font-bold">
                RG
              </div>
              <span className="font-manrope font-bold text-xl tracking-wide">
                RADIOSURGERY GLOBAL
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Global leaders in medical infrastructure and advanced technology
              distribution. Delivering precision care solutions across
              radiology, oncology, and neurosurgery.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Linkedin size={18} />} />
              <SocialIcon icon={<Twitter size={18} />} />
              <SocialIcon icon={<Youtube size={18} />} />
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="md:col-span-2">
            <h4 className="font-bold mb-6 text-[#00C9A7]">Solutions</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <FooterLink href="#">Radiology</FooterLink>
              <FooterLink href="#">Radiation Oncology</FooterLink>
              <FooterLink href="#">Neurosurgery</FooterLink>
              <FooterLink href="#">Turnkey Projects</FooterLink>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="md:col-span-2">
            <h4 className="font-bold mb-6 text-[#00C9A7]">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <FooterLink href="#">About Us</FooterLink>
              <FooterLink href="#">Careers</FooterLink>
              <FooterLink href="#">Global Locations</FooterLink>
              <FooterLink href="#">Investors</FooterLink>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4">
            <h4 className="font-bold mb-4 text-white">Stay Informed</h4>
            <p className="text-gray-400 text-sm mb-4">
              Receive the latest clinical insights and infrastructure news.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-[#00C9A7] transition-colors"
              />
              <button className="absolute right-2 top-2 bg-[#00C9A7] text-[#0B1E3B] p-1.5 rounded-md hover:bg-white transition-colors">
                <Mail size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Radiosurgery Global. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              ISO Certifications
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Helper Components
const SocialIcon = ({ icon }) => (
  <a
    href="#"
    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-[#00C9A7] hover:text-[#0B1E3B] transition-all"
  >
    {icon}
  </a>
);

const FooterLink = ({ href, children }) => (
  <li>
    <Link href={href} className="hover:text-white transition-colors">
      {children}
    </Link>
  </li>
);

export default Footer;
