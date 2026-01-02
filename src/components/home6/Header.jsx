"use client";

import Link from "next/link";

const NAV = [
  { label: "Solutions", href: "/solutions" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about-us" },
  { label: "Career", href: "/career" },
];

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-6 md:px-10 pt-4">
        <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_12px_40px_rgba(2,6,23,0.18)]">
          <div className="flex h-14 items-center justify-between px-5">
            {/* Brand */}
            <Link href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-white/15 border border-white/20" />
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-tight text-white">
                  Radiosurgery Global
                </div>
                <div className="text-[11px] tracking-wide text-white/70">
                  GLOBAL PRESENCE, LOCAL EXPERTISE
                </div>
              </div>
            </Link>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="hover:text-white transition"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <Link
              href="/contactus"
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-white/90 transition"
            >
              Request Consultation
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
