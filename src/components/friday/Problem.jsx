import { motion } from "framer-motion";
import { FileWarning, KeyRound, Bot, ArrowRight } from "lucide-react";

const cards = [
  {
    icon: FileWarning,
    tag: "Sensitive data",
    body: "AI increasingly receives customer information, code, documents, credentials and company knowledge.",
    accent: "#FFB020",
  },
  {
    icon: KeyRound,
    tag: "Uncontrolled access",
    body: "Being allowed to use AI shouldn’t mean being allowed to access everything AI can reach.",
    accent: "#7A52FF",
  },
  {
    icon: Bot,
    tag: "AI can act",
    body: "Agents increasingly interact with code, databases, APIs and enterprise tools — with real consequences.",
    accent: "#00E5FF",
  },
];

export default function Problem() {
  return (
    <section id="problem" data-testid="problem" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-4xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E5FF]">
            The shift
          </span>
          <h2 className="font-display mt-4 text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter text-white">
            AI is changing — from
            <br />
            something we <span className="text-[#a1a1aa]">ask</span>, to
            something that <span className="text-white">acts</span>.
          </h2>
        </div>

        {/* Old vs new */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          <TopologyLine label="AI then" steps={["Ask", "AI", "Answer"]} muted />
          <TopologyLine
            label="AI now"
            steps={["User", "AI", "Data", "Models", "Agents", "Tools", "Actions"]}
          />
        </div>

        <p className="mt-8 max-w-3xl text-[#a1a1aa] text-base md:text-lg leading-relaxed">
          Enterprise security was not designed for this execution path.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.tag}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                data-testid={`problem-card-${i}`}
                className="beam-border rounded-2xl p-7 md:p-8"
              >
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10"
                  style={{ background: `linear-gradient(135deg, ${c.accent}22, transparent)` }}
                >
                  <Icon className="h-5 w-5" style={{ color: c.accent }} strokeWidth={1.4} />
                </div>
                <div className="font-mono mt-5 text-[10px] uppercase tracking-[0.22em]" style={{ color: c.accent }}>
                  {c.tag}
                </div>
                <p className="mt-2 text-base md:text-[17px] text-white/90 leading-snug">{c.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TopologyLine({ label, steps, muted }) {
  return (
    <div className={`rounded-xl border ${muted ? "border-white/6" : "border-[#00E5FF]/25"} bg-white/[0.02] p-5`}>
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa] mb-4">{label}</div>
      <div className="flex items-center flex-wrap gap-2">
        {steps.map((s, i) => (
          <span key={s} className="flex items-center gap-2">
            <span
              className={`font-display text-sm px-3 py-1.5 rounded-md border ${
                muted ? "border-white/8 text-[#a1a1aa]" : "border-[#00E5FF]/25 text-white bg-[#00E5FF]/[0.04]"
              }`}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <ArrowRight className={`h-3.5 w-3.5 ${muted ? "text-[#4a4a55]" : "text-[#00E5FF]"}`} />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
