import { motion } from "framer-motion";
import { Sun, Wind, Droplets, Globe, MapPin, Zap } from "lucide-react";
import globalEnergyImg from "../assets/global-energy.jpg";

const markers = [
  {
    x: "18%",
    y: "35%",
    icon: Wind,
    label: "North Sea Wind Farm",
    color: "from-sky-400 to-blue-500",
    size: "large",
    capacity: "850 MW",
  },
  {
    x: "72%",
    y: "42%",
    icon: Sun,
    label: "Rajasthan Solar Park",
    color: "from-amber-400 to-orange-500",
    size: "large",
    capacity: "2.2 GW",
  },
  {
    x: "22%",
    y: "55%",
    icon: Sun,
    label: "Sahara Solar Fields",
    color: "from-amber-400 to-orange-500",
    size: "medium",
    capacity: "1.1 GW",
  },
  {
    x: "82%",
    y: "65%",
    icon: Droplets,
    label: "Australian Hydro",
    color: "from-cyan-400 to-teal-500",
    size: "medium",
    capacity: "580 MW",
  },
  {
    x: "35%",
    y: "70%",
    icon: Droplets,
    label: "Congo Hydroelectric",
    color: "from-cyan-400 to-teal-500",
    size: "small",
    capacity: "320 MW",
  },
  {
    x: "55%",
    y: "30%",
    icon: Wind,
    label: "Kazakhstan Wind",
    color: "from-sky-400 to-blue-500",
    size: "medium",
    capacity: "450 MW",
  },
  {
    x: "12%",
    y: "45%",
    icon: Sun,
    label: "California Solar",
    color: "from-amber-400 to-orange-500",
    size: "large",
    capacity: "1.8 GW",
  },
  {
    x: "30%",
    y: "62%",
    icon: Wind,
    label: "Brazil Wind",
    color: "from-sky-400 to-blue-500",
    size: "medium",
    capacity: "620 MW",
  },
];

const getMarkerSize = (size) => {
  switch (size) {
    case "large":
      return "w-10 h-10";
    case "medium":
      return "w-8 h-8";
    case "small":
      return "w-6 h-6";
    default:
      return "w-8 h-8";
  }
};

const getIconSize = (size) => {
  switch (size) {
    case "large":
      return "w-5 h-5";
    case "medium":
      return "w-4 h-4";
    case "small":
      return "w-3 h-3";
    default:
      return "w-4 h-4";
  }
};

const GlobalMapSection = () => (
  <section className="py-32 relative overflow-hidden">
    {/* Grand cosmic background */}
    <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-950" />

    {/* Star field effect */}

    {/* Animated orbs */}
    <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />
    <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-3xl animate-pulse delay-700" />

    {/* Floating particles */}
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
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
          <span className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-emerald-300 text-sm font-medium tracking-wider shadow-xl flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Global Network
          </span>
        </motion.div>

        <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mt-6 text-white leading-tight">
          Worldwide Energy{" "}
          <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
            Infrastructure
          </span>
        </h2>

        <p className="text-xl text-slate-300 mt-6 max-w-2xl mx-auto">
          Tracking renewable energy projects across 150+ countries with
          real-time monitoring
        </p>
      </motion.div>

      {/* Stats summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-8 mb-12"
      >
        {[
          { label: "Active Projects", value: "1,247", change: "+12%" },
          { label: "Total Capacity", value: "48.2 GW", change: "+23%" },
          { label: "Countries", value: "156", change: "+8" },
          { label: "Annual Output", value: "125 TWh", change: "+18%" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <div className="text-2xl font-display font-bold text-white">
              {stat.value}
            </div>
            <div className="text-sm text-slate-400">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Interactive Map Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative max-w-6xl mx-auto aspect-[2/1] rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/20 shadow-2xl overflow-hidden group"
      >
        {/* Map overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 via-transparent to-transparent z-10" />

        {/* Earth image background */}
        <img
          src={globalEnergyImg}
          alt="Global energy infrastructure"
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
        />

        {/* Animated markers */}
        {markers.map((m, i) => (
          <motion.div
            key={i}
            className="absolute group cursor-pointer z-30"
            style={{ left: m.x, top: m.y }}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: i * 0.1 + 0.5,
              type: "spring",
              stiffness: 200,
            }}
            whileHover={{ scale: 1.3, zIndex: 50 }}
          >
            {/* Multiple pulse rings */}
            <div
              className={`absolute inset-0 ${getMarkerSize(
                m.size
              )} -translate-x-1/2 -translate-y-1/2`}
            >
              <div
                className={`absolute inset-0 rounded-full bg-gradient-to-r ${m.color} animate-ping opacity-30`}
              />
              <div
                className={`absolute inset-0 rounded-full bg-gradient-to-r ${m.color} animate-pulse opacity-40`}
                style={{ animationDelay: "0.5s" }}
              />
            </div>

            {/* Main marker */}
            <div
              className={`${getMarkerSize(
                m.size
              )} -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r ${
                m.color
              } flex items-center justify-center relative shadow-2xl backdrop-blur-sm border-2 border-white/30`}
              style={{ boxShadow: "0 0 30px rgba(16, 185, 129, 0.5)" }}
            >
              <m.icon className={`${getIconSize(m.size)} text-white`} />
            </div>

            {/* Enhanced tooltip */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-16 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap">
              <div className="px-4 py-2 rounded-xl bg-slate-900/90 backdrop-blur-lg border border-white/20 shadow-xl">
                <p className="text-sm font-medium text-white">{m.label}</p>
                <p className="text-xs text-emerald-400 mt-1">
                  Capacity: {m.capacity}
                </p>
              </div>
              {/* Tooltip arrow */}
              <div className="w-3 h-3 bg-slate-900/90 border-l border-b border-white/20 rotate-45 transform -translate-y-1/2 mx-auto" />
            </div>

            {/* Connection line to data */}
            <motion.div
              className="absolute left-1/2 top-1/2 w-px h-12 bg-gradient-to-b from-white/50 to-transparent origin-top"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              transition={{ delay: i * 0.1 + 1 }}
            />
          </motion.div>
        ))}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 z-40 flex gap-3 p-3 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-white/10">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
            <span className="text-xs text-white">Solar</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-sky-400 to-blue-500" />
            <span className="text-xs text-white">Wind</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-teal-500" />
            <span className="text-xs text-white">Hydro</span>
          </div>
        </div>

        {/* Live indicator */}
        <div className="absolute top-4 right-4 z-40 flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-xs text-emerald-400">Live Data</span>
        </div>
      </motion.div>

      {/* Bottom stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="mt-12 text-center"
      >
        <p className="text-slate-400 text-sm">
          Tracking{" "}
          <span className="text-emerald-400 font-semibold">
            2,847 renewable energy projects
          </span>{" "}
          across 6 continents
        </p>
      </motion.div>
    </div>
  </section>
);

export default GlobalMapSection;
