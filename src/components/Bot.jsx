import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Leaf } from "lucide-react";

const presets = [
  "How many RECs do I need to offset 1000 tons of CO₂?",
  "Show cheapest solar RECs.",
  "What are current REC market prices?",
];

const fakeResponses = {
  "How many RECs do I need to offset 1000 tons of CO₂?":
    "Based on current conversion rates, you'd need approximately 1,000 RECs (1 REC = 1 MWh) to offset 1,000 tons of CO₂. However, this varies by energy source. Solar RECs average 0.9t offset per REC, so you may need ~1,111 Solar RECs.",
  "Show cheapest solar RECs.":
    "The most affordable Solar RECs right now are:\n• California Solar — $12.50/REC (45,000 available)\n• Rajasthan Solar — $14.30/REC (62,000 available)\nBoth are blockchain-verified and ISO 14064 compliant.",
  "What are current REC market prices?":
    "Current average REC prices:\n• Solar: $12.50–$14.30\n• Wind: $9.80–$10.50\n• Hydropower: $8.20\n• Biomass: $11.00\nPrices updated in real time on the marketplace.",
};

const AiBotSection = () => {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm the RENEWABLE.BOT AI assistant. Ask me anything about RECs, carbon offsets, or sustainability strategies. 🌿",
    },
  ]);
  const [input, setInput] = useState("");

  const send = (text) => {
    if (!text.trim()) return;
    const t = text.trim();
    setMessages((prev) => [...prev, { role: "user", text: t }]);
    setInput("");
    setTimeout(() => {
      const resp =
        fakeResponses[t] ||
        "That's a great question! Based on our marketplace data, I'd recommend exploring our analytics dashboard for detailed insights on that topic. Would you like me to guide you there?";
      setMessages((prev) => [...prev, { role: "bot", text: resp }]);
    }, 800);
  };

  return (
    <section
      className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-900"
      id="chat"
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-emerald-400 uppercase tracking-wider">
            AI Assistant
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold mt-3 text-white">
            Ask the{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Sustainability Bot
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 overflow-hidden shadow-2xl"
        >
          {/* Chat header */}
          <div className="p-4 border-b border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/50">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-display font-semibold text-sm text-slate-100">
                RENEWABLE.BOT AI
              </p>
              <p className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                Online
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
            <AnimatePresence>
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm whitespace-pre-line ${
                      m.role === "user"
                        ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-br-md shadow-lg shadow-emerald-500/30"
                        : "bg-white/10 backdrop-blur-lg border border-white/20 text-slate-100 rounded-bl-md"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Presets */}
          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p}
                onClick={() => send(p)}
                className="px-3 py-1.5 rounded-full text-xs bg-white/10 backdrop-blur-lg border border-white/20 text-slate-300 hover:text-emerald-400 hover:border-emerald-400/50 transition-all duration-300"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10 flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask about RECs, carbon offsets..."
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-emerald-400 transition-colors"
            />
            <button
              onClick={() => send(input)}
              className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center hover:opacity-90 transition-opacity shadow-lg shadow-emerald-500/50 hover:shadow-emerald-500/70"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AiBotSection;
