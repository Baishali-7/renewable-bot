import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Wind, Droplets, Leaf, Filter, ArrowUpDown } from "lucide-react";
import solar from "../assets/solar-farm.jpg";
import wind from "../assets/wind-farm.jpg";
import hydro from "../assets/hydro-dam.jpg";
import biomass from "../assets/biomass-plant.jpg";

const recs = [
  {
    id: 1,
    type: "Solar",
    icon: Sun,
    price: 12.5,
    available: 45000,
    location: "California, USA",
    color: "from-amber-400 to-orange-500",
    img: solar,
  },
  {
    id: 2,
    type: "Wind",
    icon: Wind,
    price: 9.8,
    available: 32000,
    location: "North Sea, EU",
    color: "from-sky-400 to-blue-500",
    img: wind,
  },
  {
    id: 3,
    type: "Hydropower",
    icon: Droplets,
    price: 8.2,
    available: 28000,
    location: "Norway",
    color: "from-cyan-400 to-teal-500",
    img: hydro,
  },
  {
    id: 4,
    type: "Biomass",
    icon: Leaf,
    price: 11.0,
    available: 15000,
    location: "Brazil",
    color: "from-green-400 to-emerald-500",
    img: biomass,
  },
  {
    id: 5,
    type: "Solar",
    icon: Sun,
    price: 14.3,
    available: 62000,
    location: "Rajasthan, India",
    color: "from-amber-400 to-orange-500",
    img: solar,
  },
  {
    id: 6,
    type: "Wind",
    icon: Wind,
    price: 10.5,
    available: 41000,
    location: "Texas, USA",
    color: "from-sky-400 to-blue-500",
    img: wind,
  },
];

const MarketplaceSection = () => {
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("");

  const filtered = recs
    .filter((r) => !filter || r.type === filter)
    .sort((a, b) => {
      if (sort === "price") return a.price - b.price;
      if (sort === "available") return b.available - a.available;
      return 0;
    });

  const types = ["", "Solar", "Wind", "Hydropower", "Biomass"];

  return (
    <section
      id="marketplace"
      className="py-24 relative bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-emerald-600 uppercase tracking-wider">
            Live Market
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold mt-3 text-slate-900">
            REC{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Marketplace
            </span>
          </h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 justify-center mb-10"
        >
          <div className="flex items-center gap-2 mr-4">
            <Filter className="w-4 h-4 text-slate-400" />
            {types.map((t) => (
              <button
                key={t || "all"}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  filter === t
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/50"
                    : "bg-slate-100 text-slate-600 hover:text-slate-900"
                }`}
              >
                {t || "All"}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-slate-400" />
            <button
              onClick={() => setSort(sort === "price" ? "" : "price")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                sort === "price"
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/50"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              Price
            </button>
            <button
              onClick={() => setSort(sort === "available" ? "" : "available")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                sort === "available"
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/50"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              Availability
            </button>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((r) => (
              <motion.div
                key={r.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 overflow-hidden group"
              >
                <div className="h-36 overflow-hidden">
                  <img
                    src={r.img}
                    alt={r.type}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-5">
                    <div>
                      <h3 className="font-display font-semibold text-lg text-slate-900">
                        {r.type} Energy Credits
                      </h3>
                      <p className="text-xs text-slate-500">{r.location}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-end mb-5">
                    <div>
                      <p className="text-xs text-slate-500">Price per REC</p>
                      <p className="text-2xl font-display font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                        ${r.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Available</p>
                      <p className="text-lg font-semibold text-slate-900">
                        {r.available.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <button className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-emerald-500/50 hover:shadow-emerald-500/70">
                    Buy Now
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default MarketplaceSection;
