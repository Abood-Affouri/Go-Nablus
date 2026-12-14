import { Link } from "react-router-dom";
import aboutUsCars from "../assets/cars/about-us-cars.jpeg";

function About() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen py-14 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="max-w-6xl mx-auto space-y-20">
        <section className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5">
            <p className="text-amber-600 text-xs font-bold tracking-wider uppercase mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
              EST. 2017 • MOUNT GERIZIM FOOTHILLS
            </p>

            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
              Driving <br />
              Nablus <br />
              Forward.
            </h1>

            <p className="text-slate-600 mt-5 text-sm leading-relaxed">
              Founded in Nablus to redefine car rental through effortless
              digital booking, an immaculate fleet, and uncompromising
              hospitality.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                to="/cars"
                className="bg-amber-400 hover:bg-amber-500 text-slate-950 px-6 py-3 rounded-full text-sm font-bold transition shadow-sm"
              >
                Explore The Fleet →
              </Link>
              <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                <span className="text-amber-500">✔</span> Local Curated Quality
              </span>
            </div>
          </div>

          <div className="md:col-span-7 relative">
            <img
              src={aboutUsCars}
              alt="Go Nablus Cars"
              className="w-full h-[380px] sm:h-[420px] object-cover rounded-3xl shadow-md"
            />

            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center font-bold shrink-0">
                  ⚡
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Autonomous Clean Standard
                  </h4>
                  <p className="text-xs text-slate-500">
                    Inspected • Sanitized • Full Battery & Fuel
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full shrink-0">
                ● Available 24/7
              </span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-3">
              <span>FLEET INVENTORY</span>
              <span>🚗</span>
            </div>
            <div className="text-4xl font-extrabold text-slate-900">150+</div>
            <p className="text-xs font-medium text-slate-500 mt-1">
              Premium Cars in Fleet
            </p>
            <div className="w-full bg-slate-100 h-1 rounded-full mt-5 overflow-hidden">
              <div className="bg-amber-400 h-full w-2/3 rounded-full"></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-3">
              <span>COMMUNITY TRUST</span>
              <span>😊</span>
            </div>
            <div className="text-4xl font-extrabold text-slate-900">
              12,000+
            </div>
            <p className="text-xs font-medium text-slate-500 mt-1">
              Happy Customers
            </p>
            <div className="w-full bg-slate-100 h-1 rounded-full mt-5 overflow-hidden">
              <div className="bg-slate-900 h-full w-3/4 rounded-full"></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-3">
              <span>HERITAGE</span>
              <span>🕒</span>
            </div>
            <div className="text-4xl font-extrabold text-slate-900">8+</div>
            <p className="text-xs font-medium text-slate-500 mt-1">
              Years of Experience
            </p>
            <div className="w-full bg-slate-100 h-1 rounded-full mt-5 overflow-hidden">
              <div className="bg-amber-400 h-full w-1/2 rounded-full"></div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-1">
                PRINCIPLES OF HOSPITALITY
              </p>
              <h2 className="text-3xl font-extrabold text-slate-900">
                Our Standards
              </h2>
            </div>
            <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
              Meticulous attention to mechanical integrity and pure transparent
              service. No compromises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 mb-5">
                  🔒
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Trust</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Clear contracts, zero hidden charges. What you see during
                  online reservation is exactly what you pay at collection.
                </p>
              </div>
              <div className="border-t border-slate-100 mt-6 pt-4 text-[11px] font-semibold text-slate-600">
                🛡 100% Guaranteed Pricing
              </div>
            </div>

            <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 mb-5">
                  💺
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  Comfort
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Pristine, sanitized, top-trim vehicles. Each model undergoes
                  rigorous 48-point acoustic and mechanical checks.
                </p>
              </div>
              <div className="border-t border-slate-100 mt-6 pt-4 text-[11px] font-semibold text-slate-600">
                ✨ Hospitality Grade Clean
              </div>
            </div>

            <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 mb-5">
                  🎧
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  Support
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  24/7 round-the-clock local team ready across Palestine.
                  Roadside concierge and direct instant WhatsApp dispatch.
                </p>
              </div>
              <div className="border-t border-slate-100 mt-6 pt-4 text-[11px] font-semibold text-slate-600">
                ⚡ &lt; 3 Min Instant Response
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#0B192C] rounded-2xl p-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-white shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-amber-400 text-lg shrink-0">
              🏢
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                Nablus Operational Flagship
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Rafidia Main St., Next to Al-Najah Old Campus, Nablus
              </p>
            </div>
          </div>

          <Link
            to="/contact-us"
            className="bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-bold px-5 py-2.5 rounded-full transition shrink-0"
          >
            Visit Concierge
          </Link>
        </section>
      </div>
    </div>
  );
}

export default About;