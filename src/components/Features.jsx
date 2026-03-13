import { motion } from "framer-motion";
import {
  ShoppingCart,
  BarChart2,
  ShieldCheck,
  LineChart,
  Globe,
  Bot,
} from "lucide-react";

const features = [
  {
    icon: ShoppingCart,
    title: "REC Marketplace",
    desc: "Browse and trade verified renewable energy credits from global sources in real time.",
  },
  {
    icon: BarChart2,
    title: "Carbon Offset Tracker",
    desc: "Monitor your company's carbon footprint and offset progress with live dashboards.",
  },
  {
    icon: ShieldCheck,
    title: "Credit Verification",
    desc: "Blockchain-backed verification ensures every REC is authentic and traceable.",
  },
  {
    icon: LineChart,
    title: "Sustainability Analytics",
    desc: "Deep analytics on energy consumption, carbon savings, and ESG performance.",
  },
  {
    icon: Globe,
    title: "Global Energy Network",
    desc: "Access renewable energy projects across 150+ countries worldwide.",
  },
  {
    icon: Bot,
    title: "AI Sustainability Assistant",
    desc: "Get instant answers and recommendations from our AI-powered sustainability bot.",
  },
];

const FeaturesSection = () => (
  <section
    id="features"
    className="py-24 relative bg-gradient-to-b from-slate-50 to-white overflow-hidden"
  >
    {/* Background glow effect */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-3xl" />

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-emerald-600 uppercase tracking-wider">
          Platform Features
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold mt-3 text-slate-900">
          Everything You Need to{" "}
          <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Go Green
          </span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group p-8 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10"
          >
            <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center mb-5 group-hover:shadow-lg group-hover:shadow-emerald-500/30 transition-shadow duration-300">
              <f.icon className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-3 text-slate-900">
              {f.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
