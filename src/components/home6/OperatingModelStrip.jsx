export default function OperatingModelStrip() {
  const STEPS = [
    { title: "Technology", desc: "Best-in-class solutions" },
    { title: "Planning", desc: "Clinical + facility readiness" },
    { title: "Financing", desc: "PPP / donor enablement" },
    { title: "Delivery", desc: "Turnkey execution" },
    { title: "Operations", desc: "Training + support" },
  ];

  return (
    <section id="operating-model" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-10">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 md:p-7">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                How we deliver complex programs
              </div>
              <div className="mt-1 text-sm text-slate-600">
                A simple operating model—so stakeholders immediately understand
                the journey.
              </div>
            </div>
            <div className="text-xs text-slate-500">
              (Demo strip — maps directly to page architecture)
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {STEPS.map((s, idx) => (
              <div
                key={s.title}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-4"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-slate-900">
                    {s.title}
                  </div>
                  <div className="text-xs font-semibold text-slate-400">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                </div>
                <div className="mt-2 text-sm text-slate-600">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
