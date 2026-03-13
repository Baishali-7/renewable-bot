import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calculator,
  TrendingDown,
  Leaf,
  Target,
  Sparkles,
  ArrowRight,
  Recycle,
  Wind,
} from "lucide-react";

const CalculatorSection = () => {
  const [emissions, setEmissions] = useState(1000);
  const [recs, setRecs] = useState(500);

  const offsetPct = Math.min(100, Math.round((recs / emissions) * 100));
  const reduced = Math.min(emissions, recs);
  const remaining = Math.max(0, emissions - recs);

  // Calculate equivalent trees planted
  const treesPlanted = Math.round(reduced * 45); // Average tree absorbs 22kg CO2 per year, so ~45 trees per ton over lifetime
  const carsRemoved = Math.round(reduced / 4.6); // Average car emits 4.6 tons per year

  return (
    <section
      id="calculator"
      className="py-32 relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-teal-50"
    >
      {/* Light theme decorative elements */}

      {/* Soft glowing orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-200/40 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-100/30 to-teal-100/30 rounded-full blur-3xl" />

      {/* Floating leaves decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-emerald-200/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          >
            <Leaf className="w-12 h-12" />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.95 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6"
          >
            <span className="px-6 py-2 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 border border-emerald-200 text-emerald-700 text-sm font-medium tracking-wider shadow-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Interactive Tool
            </span>
          </motion.div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 text-slate-900">
            Carbon Offset{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Calculator
            </span>
          </h2>

          <p className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            See the real impact of your REC purchases on your carbon footprint
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Inputs Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xl hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-emerald-100 to-teal-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Calculator className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      Input Parameters
                    </h3>
                    <p className="text-sm text-slate-500">
                      Adjust the sliders to calculate impact
                    </p>
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Emissions Slider */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <Target className="w-4 h-4 text-emerald-500" />
                        Company Emissions
                      </label>
                      <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-100">
                        <span className="font-display font-bold text-emerald-700">
                          {emissions.toLocaleString()}
                        </span>
                        <span className="text-xs text-slate-500 ml-1">
                          tons CO₂
                        </span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={100}
                      max={10000}
                      step={100}
                      value={emissions}
                      onChange={(e) => setEmissions(Number(e.target.value))}
                      className="w-full h-3 rounded-lg appearance-none cursor-pointer bg-gradient-to-r from-emerald-300 to-emerald-500"
                      style={{
                        background: `linear-gradient(90deg, #10b981 ${
                          (emissions / 10000) * 100
                        }%, #e2e8f0 ${(emissions / 10000) * 100}%)`,
                      }}
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-2">
                      <span>100 tons</span>
                      <span>5,000 tons</span>
                      <span>10,000 tons</span>
                    </div>
                  </div>

                  {/* RECs Slider */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <Recycle className="w-4 h-4 text-teal-500" />
                        RECs Purchased
                      </label>
                      <div className="px-4 py-2 rounded-xl bg-teal-50 border border-teal-100">
                        <span className="font-display font-bold text-teal-700">
                          {recs.toLocaleString()}
                        </span>
                        <span className="text-xs text-slate-500 ml-1">
                          credits
                        </span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10000}
                      step={50}
                      value={recs}
                      onChange={(e) => setRecs(Number(e.target.value))}
                      className="w-full h-3 rounded-lg appearance-none cursor-pointer bg-gradient-to-r from-teal-300 to-teal-500"
                      style={{
                        background: `linear-gradient(90deg, #14b8a6 ${
                          (recs / 10000) * 100
                        }%, #e2e8f0 ${(recs / 10000) * 100}%)`,
                      }}
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-2">
                      <span>0 RECs</span>
                      <span>5,000 RECs</span>
                      <span>10,000 RECs</span>
                    </div>
                  </div>

                  {/* Quick tips */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100">
                    <p className="text-sm text-slate-600 flex items-start gap-2">
                      <Wind className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>
                        1 REC typically represents 1 MWh of renewable energy,
                        offsetting approximately 0.5-1 ton of CO₂ depending on
                        the energy source.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Results Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xl hover:shadow-2xl hover:shadow-teal-500/10 transition-all duration-500">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-teal-100 to-emerald-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <TrendingDown className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      Impact Results
                    </h3>
                    <p className="text-sm text-slate-500">
                      Your environmental contribution
                    </p>
                  </div>
                </div>

                {/* Progress ring and main metrics */}
                <div className="flex flex-col items-center mb-8">
                  <div className="relative w-44 h-44 mb-4">
                    <svg
                      className="w-full h-full -rotate-90"
                      viewBox="0 0 100 100"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={264}
                        initial={{ strokeDashoffset: 264 }}
                        animate={{
                          strokeDashoffset: 264 - (264 * offsetPct) / 100,
                        }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                      <defs>
                        <linearGradient
                          id="gradient"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#10b981" />
                          <stop offset="100%" stopColor="#14b8a6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-display font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                        {offsetPct}%
                      </span>
                      <span className="text-xs text-slate-500">
                        Offset Achieved
                      </span>
                    </div>
                  </div>

                  {/* Main metrics */}
                  <div className="grid grid-cols-2 gap-4 w-full">
                    <div className="text-center p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                      <p className="text-xs text-slate-500 mb-1">CO₂ Reduced</p>
                      <p className="text-2xl font-display font-bold text-emerald-700">
                        {reduced.toLocaleString()}
                      </p>
                      <p className="text-xs text-emerald-600">tons</p>
                    </div>
                    <div className="text-center p-4 rounded-2xl bg-slate-50 border border-slate-200">
                      <p className="text-xs text-slate-500 mb-1">Remaining</p>
                      <p className="text-2xl font-display font-bold text-slate-700">
                        {remaining.toLocaleString()}
                      </p>
                      <p className="text-xs text-slate-500">tons</p>
                    </div>
                  </div>
                </div>

                {/* Impact visualization */}
                <div className="space-y-4 mt-6">
                  <h4 className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <Leaf className="w-4 h-4 text-emerald-500" />
                    Equivalent Environmental Impact
                  </h4>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
                      <p className="text-xs text-slate-500">Trees Planted</p>
                      <p className="text-lg font-display font-bold text-emerald-700">
                        {treesPlanted.toLocaleString()}
                      </p>
                      <p className="text-xs text-emerald-600">mature trees</p>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-100">
                      <p className="text-xs text-slate-500">Cars Removed</p>
                      <p className="text-lg font-display font-bold text-teal-700">
                        {carsRemoved.toLocaleString()}
                      </p>
                      <p className="text-xs text-teal-600">for one year</p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="w-full mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 transition-all duration-300"
                >
                  Start Offsetting Now
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Additional info banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-200"
          >
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-700">
                    <span className="font-semibold">Pro Tip:</span> Most
                    companies aim for 100% offset within 3-5 years. Start with a
                    realistic target and scale up annually.
                  </p>
                </div>
              </div>
              <button className="px-4 py-2 rounded-xl text-emerald-700 bg-emerald-50 border border-emerald-200 text-sm font-medium hover:bg-emerald-100 transition-colors">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CalculatorSection;
