import Link from "next/link";
import Image from "next/image";

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
      {children}
    </span>
  );
}

function PanelSection({ title, children }) {
  return (
    <div className="rounded-2xl border border-white/12 bg-white/8 backdrop-blur-xl p-4">
      <div className="text-[11px] font-semibold tracking-wide text-white/70 uppercase">
        {title}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden">
      {/* Background */}
      <Image
        src="/home1/hero.jpg"
        alt="Advanced oncology and imaging infrastructure"
        fill
        priority
        className="object-cover"
      />

      {/* Cinematic overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/45 to-slate-950/25" />
      <div className="absolute inset-0 bg-black/15" />

      {/* Content */}
      <div className="relative z-10">
        <div className="mx-auto max-w-7xl px-6 md:px-10 pt-24 md:pt-28 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* LEFT: Message */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 backdrop-blur px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-white" />
                <span className="text-[11px] font-semibold tracking-wide text-white/80">
                  EMEA & APAC • Radiation Oncology & Medical Imaging
                </span>
              </div>

              <h1 className="mt-7 text-[44px] leading-[1.02] md:text-[56px] font-semibold tracking-tight text-white">
                Infrastructure partner for advanced oncology & imaging programs
              </h1>

              <p className="mt-5 text-base md:text-lg leading-relaxed text-white/80 max-w-xl">
                Distribution, turnkey project delivery and advisory support for
                complex cancer treatment and imaging ecosystems—across public
                and private sector stakeholders.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contactus"
                  className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-white/90 transition"
                >
                  Request Consultation
                </Link>
                <Link
                  href="#operating-model"
                  className="rounded-xl border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
                >
                  Explore How We Deliver
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-2">
                <Pill>Hospitals</Pill>
                <Pill>Governments</Pill>
                <Pill>Partners</Pill>
                <Pill>Donors / Financiers</Pill>
              </div>

              <div className="mt-8 text-sm text-white/70">
                Turnkey Projects • Distribution & Commercialization • Advisory •
                Financing Support • Program Delivery
              </div>
            </div>

            {/* RIGHT: Business Model Panel */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-white/14 bg-white/10 backdrop-blur-2xl shadow-[0_18px_60px_rgba(2,6,23,0.35)] overflow-hidden">
                <div className="px-6 py-5 border-b border-white/10">
                  <div className="text-sm font-semibold text-white">
                    Your Business, Clarified
                  </div>
                  <div className="mt-1 text-xs text-white/70">
                    A structured view of what you already do—so decision-makers
                    understand it instantly.
                  </div>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <PanelSection title="What we deliver (modalities)">
                    <div className="flex flex-wrap gap-2">
                      <Pill>Proton Therapy</Pill>
                      <Pill>BNCT</Pill>
                      <Pill>MR Linac</Pill>
                      <Pill>Radiosurgery</Pill>
                      <Pill>Advanced Imaging</Pill>
                    </div>
                  </PanelSection>

                  <PanelSection title="Where we operate">
                    <div className="space-y-2 text-sm text-white/80">
                      <div className="flex items-center justify-between">
                        <span>EMEA</span>
                        <span className="text-white/60">
                          Programs & delivery
                        </span>
                      </div>
                      <div className="h-px bg-white/10" />
                      <div className="flex items-center justify-between">
                        <span>APAC</span>
                        <span className="text-white/60">
                          Distribution & projects
                        </span>
                      </div>
                    </div>
                  </PanelSection>

                  <PanelSection title="How we deliver">
                    <div className="space-y-3 text-sm text-white/80">
                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-white/70" />
                        <div>
                          <div className="font-semibold text-white">
                            Distribution & Commercialization
                          </div>
                          <div className="text-white/60 text-xs">
                            Global sales network across healthcare groups
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-white/70" />
                        <div>
                          <div className="font-semibold text-white">
                            Turnkey Hospital Projects
                          </div>
                          <div className="text-white/60 text-xs">
                            Design → procurement → installation → commissioning
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-white/70" />
                        <div>
                          <div className="font-semibold text-white">
                            Advisory & Project Enablement
                          </div>
                          <div className="text-white/60 text-xs">
                            Planning, financing support & project management
                          </div>
                        </div>
                      </div>
                    </div>
                  </PanelSection>

                  <PanelSection title="Who we work with">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl border border-white/12 bg-white/8 px-3 py-3 text-sm text-white/85">
                        Public sector
                      </div>
                      <div className="rounded-xl border border-white/12 bg-white/8 px-3 py-3 text-sm text-white/85">
                        Private hospitals
                      </div>
                      <div className="rounded-xl border border-white/12 bg-white/8 px-3 py-3 text-sm text-white/85">
                        Donors / financiers
                      </div>
                      <div className="rounded-xl border border-white/12 bg-white/8 px-3 py-3 text-sm text-white/85">
                        Tech partners
                      </div>
                    </div>
                  </PanelSection>
                </div>

                <div className="px-6 py-5 border-t border-white/10 bg-white/5">
                  <div className="text-xs text-white/70">
                    This structure becomes your site architecture: each layer
                    maps to a page without confusion.
                  </div>
                </div>
              </div>

              {/* subtle credibility line */}
              <div className="mt-4 text-xs text-white/65">
                Built for stakeholders who fund, approve and execute high-value
                healthcare programs.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
