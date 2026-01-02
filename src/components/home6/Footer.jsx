import Link from "next/link";

const CITIES = [
  "London",
  "Munich",
  "New Delhi",
  "Singapore",
  "Jakarta",
  "Sydney",
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className="text-sm font-semibold text-slate-900">
              Radiosurgery Global
            </div>
            <div className="mt-2 text-sm text-slate-600">
              Global presence, local expertise across oncology and imaging
              programs.
            </div>

            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <div className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                Global presence
              </div>
              <div className="mt-2 text-sm text-slate-700">
                {CITIES.join(" • ")}
              </div>
            </div>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Solutions
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <Link className="hover:text-slate-900" href="/proton">
                    Proton
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-slate-900" href="/bnct">
                    BNCT
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-slate-900" href="/radiosurgery">
                    Radiosurgery
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-slate-900" href="/imaging">
                    Imaging
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-slate-900">
                Services
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <Link className="hover:text-slate-900" href="/services">
                    Turnkey Projects
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-slate-900" href="/services">
                    Advisory
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-slate-900" href="/services">
                    Financing Support
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-slate-900" href="/services">
                    Project Management
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-slate-900">
                Company
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <Link className="hover:text-slate-900" href="/about-us">
                    About
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-slate-900" href="/career">
                    Career
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-slate-900" href="/contactus">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-slate-900">
                Contact
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>info@radiosurgeryglobal.com</li>
                <li className="text-xs text-slate-500">
                  EMEA & APAC operations
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Radiosurgery Global</p>
          <p>All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}
