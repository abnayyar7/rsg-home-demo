"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Building,
  Stethoscope,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

const About = () => {
  return (
    <section className="bg-[#050f1e] py-24 relative overflow-hidden">
      {/* Background Texture: Subtle Grid (Continuity from Hero) */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* 1. SECTION HEADER */}
        <div className="max-w-3xl mb-20">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[#00C9A7] font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Who We Are
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-manrope font-bold text-white leading-tight mb-6"
          >
            Bridging the gap between{" "}
            <span className="text-[#00C9A7]">Capital</span>,{" "}
            <span className="text-[#00C9A7]">Construction</span>, and{" "}
            <span className="text-[#00C9A7]">Clinical Care</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg leading-relaxed"
          >
            We are leaders in Radiation Oncology solutions across EMEA and APAC.
            From securing international financing for national cancer centers to
            deploying Proton Beam Therapy systems, we handle the entire
            lifecycle of healthcare infrastructure.
          </motion.p>
        </div>

        {/* 2. THE BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Turnkey Projects (Large - Spans 8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 bg-[#0B1E3B]/40 border border-white/10 rounded-2xl p-8 hover:bg-[#0B1E3B]/60 transition-colors group relative overflow-hidden"
          >
            {/* Hover Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#00C9A7]/0 to-[#00C9A7]/5 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
              <div className="p-4 bg-[#00C9A7]/10 rounded-xl text-[#00C9A7]">
                <Building size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Turnkey Hospital Development
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  We don't just supply equipment; we build the facility. Working
                  with public & private sectors, partners, and donors to deliver
                  state-of-the-art Cancer treatment centers from the ground up.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Tag text="Project Financing" />
                  <Tag text="Architecture" />
                  <Tag text="Clinical Training" />
                  <Tag text="Proton Beam Therapy" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Global Reach (Tall - Spans 4 cols, 2 rows height) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 md:row-span-2 bg-[#00C9A7] rounded-2xl p-8 relative overflow-hidden group"
          >
            {/* Abstract Map Background Pattern */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/2000px-World_map_blank_without_borders.svg.png')] bg-cover bg-center mix-blend-multiply transition-transform duration-1000 group-hover:scale-110" />

            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white mb-6">
                  <Globe size={24} />
                </div>
                <h3 className="text-2xl font-bold text-[#0B1E3B] mb-2">
                  Global Footprint
                </h3>
                <p className="text-[#0B1E3B]/80 font-medium">
                  Leading operations across EMEA & APAC regions.
                </p>
              </div>

              <div className="mt-10">
                <div className="text-5xl font-bold text-[#0B1E3B] mb-2">
                  15+
                </div>
                <p className="text-[#0B1E3B]/70 font-semibold uppercase text-xs tracking-wider">
                  Countries Served
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Advisory & Finance (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4 bg-[#0B1E3B]/40 border border-white/10 rounded-2xl p-8 hover:border-[#00C9A7]/30 transition-all group"
          >
            <div className="p-3 bg-blue-500/10 rounded-lg w-fit text-blue-400 mb-4 group-hover:scale-110 transition-transform">
              <Briefcase size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Advisory & Finance
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Structuring PPP models and securing funding from international
              donors for national healthcare projects.
            </p>
            <a
              href="#"
              className="inline-flex items-center text-blue-400 text-sm font-bold hover:text-blue-300"
            >
              Our Financial Models <ArrowUpRight size={16} className="ml-1" />
            </a>
          </motion.div>

          {/* Card 4: Advanced Tech (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-4 bg-[#0B1E3B]/40 border border-white/10 rounded-2xl p-8 hover:border-[#00C9A7]/30 transition-all group"
          >
            <div className="p-3 bg-purple-500/10 rounded-lg w-fit text-purple-400 mb-4 group-hover:scale-110 transition-transform">
              <Stethoscope size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Precision Tech
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Exclusive rights for ViewRay MRIdian, GammaPod, and AVO LiGHT
              Proton Therapy systems.
            </p>
            <a
              href="#"
              className="inline-flex items-center text-purple-400 text-sm font-bold hover:text-purple-300"
            >
              View Technology <ArrowUpRight size={16} className="ml-1" />
            </a>
          </motion.div>
        </div>

        {/* 3. TRUSTED PARTNERS STRIP */}
        <div className="mt-20 border-t border-white/5 pt-10">
          <p className="text-center text-gray-500 text-sm uppercase tracking-widest mb-8">
            Trusted by Global Innovators
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Replace with real SVGs or Images */}
            <span className="text-xl font-bold text-white">ViewRay</span>
            <span className="text-xl font-bold text-white">Xcision</span>
            <span className="text-xl font-bold text-white">AVO LiGHT</span>
            <span className="text-xl font-bold text-white">Radformation</span>
            <span className="text-xl font-bold text-white">Accuray</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper Component for Tags
const Tag = ({ text }) => (
  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-gray-300">
    {text}
  </span>
);

export default About;
