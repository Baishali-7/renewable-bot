import { motion } from "framer-motion";
import { Sun, Wind, Droplets, BarChart3, ArrowRight } from "lucide-react";
import hero from "../assets/hero-bg.jpg";
import dashboard from "../assets/dashboard-mockup.png";

const floatingIcons = [
  { Icon: Sun, x: "10%", y: "20%", delay: 0 },
  { Icon: Wind, x: "85%", y: "15%", delay: 1 },
  { Icon: Droplets, x: "75%", y: "70%", delay: 2 },
  { Icon: BarChart3, x: "15%", y: "75%", delay: 0.5 },
];

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-900">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img
        src={hero}
        alt=""
        className="w-full h-full object-cover  mix-blend-overlay"
      />
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-emerald-900/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/10" />
    </div>

    <div className="container mx-auto px-4 relative z-10 pt-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-emerald-400 to-teal-400 text-white mb-6 shadow-lg shadow-emerald-500/25">
              The Future of Energy Trading
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6"
          >
            Trade Renewable Energy Credits{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Smarter
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-slate-300 mb-10 max-w-xl"
          >
            A global marketplace to track, verify, and trade Renewable Energy
            Credits (RECs) while achieving corporate sustainability goals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#marketplace"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-lg flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/50 hover:shadow-emerald-500/70 hover:scale-105 transition-all duration-300"
            >
              Explore REC Marketplace <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#calculator"
              className="px-8 py-4 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 text-white font-semibold text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-all duration-300"
            >
              Track Carbon Offset
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-12 grid grid-cols-3 gap-6 max-w-md"
          >
            {[
              { val: "12M+", label: "RECs Traded" },
              { val: "150+", label: "Countries" },
              { val: "98%", label: "Verification Rate" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-display font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  {s.val}
                </div>
                <div className="text-xs text-slate-400 mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, x: 60, rotateY: -10 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hidden lg:block perspective-1000"
        >
          <motion.img
            src={dashboard}
            alt="RENEWABLE.BOT Dashboard"
            className="w-full drop-shadow-2xl rounded-lg shadow-2xl shadow-emerald-500/20"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
