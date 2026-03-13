import { motion } from "framer-motion";
import { UserPlus, Search, CreditCard, TrendingDown } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Connect Your Profile",
    desc: "Link your company's sustainability profile and set your carbon reduction targets.",
  },
  {
    icon: Search,
    title: "Browse Verified RECs",
    desc: "Explore renewable energy credits from solar, wind, hydro, and biomass sources.",
  },
  {
    icon: CreditCard,
    title: "Purchase & Trade",
    desc: "Buy RECs instantly or set up automated trading strategies for optimal pricing.",
  },
  {
    icon: TrendingDown,
    title: "Track Impact",
    desc: "Monitor your carbon reduction in real time with detailed analytics dashboards.",
  },
];

const HowItWorksSection = () => (
  <section
    id="how-it-works"
    className=" py-24 relative overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-900"
  >
    {/* Background glow */}
    <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl" />

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-emerald-400 uppercase tracking-wider">
          How It Works
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold mt-3 text-white">
          Start Trading in{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            4 Simple Steps
          </span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-4 gap-8 relative">
        {/* Connection line */}
        <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 opacity-30" />

        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="text-center relative"
          >
            <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center mx-auto mb-6 relative z-10 shadow-xl hover:shadow-emerald-500/20 hover:border-emerald-400/30 transition-all duration-300">
              <s.icon className="w-9 h-9 text-emerald-400" />
              <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold flex items-center justify-center shadow-lg shadow-emerald-500/50">
                {i + 1}
              </span>
            </div>
            <h3 className="font-display text-lg font-semibold text-slate-100 mb-2">
              {s.title}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
