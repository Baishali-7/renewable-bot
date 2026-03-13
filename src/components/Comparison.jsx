import { motion } from "framer-motion";
import {
  Check,
  X,
  Zap,
  Shield,
  Globe,
  TrendingUp,
  Award,
  Sparkles,
} from "lucide-react";

const rows = [
  {
    feature: "Trading Speed",
    traditional: "Days",
    bot: "Instant",
    botWins: true,
  },
  {
    feature: "Transparency",
    traditional: "Limited",
    bot: "Full Blockchain",
    botWins: true,
  },
  {
    feature: "Automation",
    traditional: "Manual",
    bot: "AI-Powered",
    botWins: true,
  },
  {
    feature: "Market Access",
    traditional: "Regional",
    bot: "Global (150+)",
    botWins: true,
  },
  {
    feature: "Price Visibility",
    traditional: "Opaque",
    bot: "Real-Time",
    botWins: true,
  },
  {
    feature: "Verification",
    traditional: "Slow Audit",
    bot: "Instant On-Chain",
    botWins: true,
  },
];

const benefits = [
  { icon: Zap, text: "10x Faster Trading" },
  { icon: Shield, text: "100% Transparent" },
  { icon: Globe, text: "Global Market Access" },
  { icon: TrendingUp, text: "Better Price Discovery" },
];

const ComparisonSection = () => (
  <section
    className="py-32 relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50"
    id="compare"
  >
    {/* Light theme decorative elements */}

    {/* Soft glowing orbs for light theme */}
    <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl" />
    <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-100/40 to-teal-100/40 rounded-full blur-3xl" />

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
          <span className="px-6 py-2 rounded-full bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-700 text-sm font-medium tracking-wider shadow-sm flex items-center gap-2">
            <Award className="w-4 h-4" />
            Why Choose Us
          </span>
        </motion.div>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 text-slate-900">
          Traditional vs{" "}
          <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            RENEWABLE.BOT
          </span>
        </h2>

        <p className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
          See how our platform revolutionizes renewable energy credit trading
          with cutting-edge technology
        </p>
      </motion.div>

      {/* Benefits highlights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-6 mb-12"
      >
        {benefits.map((benefit, i) => (
          <motion.div
            key={benefit.text}
            whileHover={{ y: -4, scale: 1.02 }}
            className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-100 to-teal-100 flex items-center justify-center">
              <benefit.icon className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="font-medium text-slate-800">{benefit.text}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="max-w-4xl mx-auto"
      >
        {/* Main comparison table */}
        <div className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          {/* Table Header with gradients */}
          <div className="grid grid-cols-3 gap-4 p-6 bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
            <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
              Feature
            </div>
            <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider text-center">
              Traditional Market
            </div>
            <div className="text-sm font-semibold uppercase tracking-wider text-center bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              RENEWABLE.BOT
            </div>
          </div>

          {/* Table rows */}
          <div className="divide-y divide-slate-100">
            {rows.map((r, i) => (
              <motion.div
                key={r.feature}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 + 0.4 }}
                whileHover={{ backgroundColor: "rgba(16, 185, 129, 0.02)" }}
                className="grid grid-cols-3 gap-4 p-5 transition-colors duration-200"
              >
                <div className="font-medium text-slate-800 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2" />
                  {r.feature}
                </div>

                <div className="text-center text-slate-500 flex items-center justify-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                    <X className="w-3.5 h-3.5 text-red-500" />
                  </div>
                  <span>{r.traditional}</span>
                </div>

                <div className="text-center font-medium flex items-center justify-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent font-semibold">
                    {r.bot}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer with CTA */}
          <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-t border-emerald-100">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-emerald-500" />
                <span className="text-sm text-slate-700">
                  Join{" "}
                  <span className="font-semibold text-emerald-600">
                    2,500+ companies
                  </span>{" "}
                  already using our platform
                </span>
              </div>
              <button className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105">
                Start Trading Now
              </button>
            </div>
          </div>
        </div>

        {/* Additional stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-3 gap-6 mt-8"
        >
          {[
            { value: "98%", label: "Customer Satisfaction" },
            { value: "$2.5B+", label: "RECs Traded" },
            { value: "0.1s", label: "Average Settlement" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-200"
            >
              <div className="text-2xl font-display font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default ComparisonSection;
