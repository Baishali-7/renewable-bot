import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingUp, Zap, Globe, Activity } from "lucide-react";

const lineData = [
  { month: "Jan", recs: 4200 },
  { month: "Feb", recs: 5100 },
  { month: "Mar", recs: 4800 },
  { month: "Apr", recs: 6300 },
  { month: "May", recs: 7100 },
  { month: "Jun", recs: 8200 },
  { month: "Jul", recs: 9500 },
  { month: "Aug", recs: 8800 },
  { month: "Sep", recs: 10200 },
  { month: "Oct", recs: 11500 },
  { month: "Nov", recs: 12800 },
  { month: "Dec", recs: 14200 },
];

const barData = [
  { source: "Solar", offset: 42000 },
  { source: "Wind", offset: 35000 },
  { source: "Hydro", offset: 28000 },
  { source: "Biomass", offset: 15000 },
];

const pieData = [
  { name: "Solar", value: 38 },
  { name: "Wind", value: 28 },
  { name: "Hydro", value: 22 },
  { name: "Biomass", value: 12 },
];

const COLORS = ["#FBBF24", "#3B82F6", "#14B8A6", "#10B981"];

const AnalyticsSection = () => (
  <section id="analytics" className="py-32 relative overflow-hidden">
    {/* Grand background with multiple layers */}
    <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-950" />

    {/* Animated gradient orbs */}
    <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-500/30 rounded-full blur-3xl animate-pulse" />
    <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-500/30 rounded-full blur-3xl animate-pulse delay-1000" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full blur-3xl" />

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <motion.div
          initial={{ scale: 0.95 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block mb-6"
        >
          <span className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-emerald-300 text-sm font-medium tracking-wider shadow-xl">
            ✦ Data Insights ✦
          </span>
        </motion.div>

        <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mt-6 text-white leading-tight">
          Sustainability{" "}
          <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
            Analytics
          </span>
        </h2>

        <p className="text-xl text-slate-300 mt-6 max-w-2xl mx-auto">
          Real-time monitoring and predictive insights for your renewable energy
          portfolio
        </p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
      >
        {[
          {
            icon: TrendingUp,
            label: "Total RECs Traded",
            value: "142.5K",
            change: "+23%",
          },
          {
            icon: Zap,
            label: "Energy Generated",
            value: "425 GWh",
            change: "+18%",
          },
          { icon: Globe, label: "Countries Active", value: "32", change: "+5" },
          {
            icon: Activity,
            label: "Carbon Offset",
            value: "125K t",
            change: "+31%",
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            whileHover={{ y: -5, scale: 1.02 }}
            className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm text-emerald-300">{stat.label}</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-display font-bold text-white">
                {stat.value}
              </span>
              <span className="text-sm font-medium text-emerald-400 bg-emerald-500/20 px-2 py-1 rounded-full">
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Line chart - Trading Activity */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 group"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Global REC Trading Activity
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Monthly trading volume trend
              </p>
            </div>
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-emerald-400 text-sm">
              +189% YoY
            </div>
          </div>

          <div className="h-[300px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.1)"
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: "#94A3B8" }}
                  stroke="rgba(255,255,255,0.2)"
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#94A3B8" }}
                  stroke="rgba(255,255,255,0.2)"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.9)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "1rem",
                    backdropFilter: "blur(10px)",
                    color: "white",
                  }}
                  labelStyle={{ color: "#94A3B8" }}
                />
                <Line
                  type="monotone"
                  dataKey="recs"
                  stroke="#10B981"
                  strokeWidth={4}
                  dot={{
                    fill: "#10B981",
                    r: 6,
                    strokeWidth: 2,
                    stroke: "white",
                  }}
                  activeDot={{
                    r: 8,
                    fill: "#10B981",
                    stroke: "white",
                    strokeWidth: 2,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pie chart - Energy Mix */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 group"
        >
          <h3 className="font-display text-xl font-semibold text-white mb-2">
            Energy Mix Distribution
          </h3>
          <p className="text-sm text-slate-400 mb-6">
            Portfolio breakdown by source
          </p>

          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={6}
                dataKey="value"
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 23, 42, 0.9)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "1rem",
                  backdropFilter: "blur(10px)",
                  color: "white",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-2 gap-3 mt-6">
            {pieData.map((d, i) => (
              <div
                key={d.name}
                className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/10"
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[i] }}
                />
                <span className="text-sm text-slate-300">{d.name}</span>
                <span className="text-sm font-semibold text-white ml-auto">
                  {d.value}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bar chart - Carbon Offset */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-3 p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 group"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-400" />
                Carbon Offset by Source
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Total CO₂ reduction in metric tons
              </p>
            </div>
            <div className="flex gap-2">
              <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-emerald-400 text-sm">
                Q4 2024
              </div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.1)"
              />
              <XAxis
                dataKey="source"
                tick={{ fontSize: 14, fill: "#94A3B8" }}
                stroke="rgba(255,255,255,0.2)"
              />
              <YAxis
                tick={{ fontSize: 14, fill: "#94A3B8" }}
                stroke="rgba(255,255,255,0.2)"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 23, 42, 0.9)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "1rem",
                  backdropFilter: "blur(10px)",
                  color: "white",
                }}
              />
              <Bar dataKey="offset" radius={[12, 12, 0, 0]}>
                {barData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          {/* Total stats */}
          <div className="grid grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10">
            {barData.map((item, i) => (
              <div key={item.source} className="text-center">
                <div className="text-lg font-display font-bold text-white">
                  {item.offset.toLocaleString()}
                </div>
                <div className="text-xs text-slate-400 mt-1">{item.source}</div>
                <div className="text-xs text-emerald-400 mt-1">tons CO₂</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AnalyticsSection;
