import { motion } from "framer-motion";
import { Landmark, Stethoscope, Github, Building2, Bot } from "lucide-react";

const cases = [
  {
    icon: Landmark,
    title: "Financial services",
    body: "Protect sensitive customer and financial information while enabling secure AI adoption.",
    color: "#00E5FF",
  },
  {
    icon: Stethoscope,
    title: "Healthcare",
    body: "Control how sensitive information reaches AI systems.",
    color: "#00E676",
  },
  {
    icon: Github,
    title: "Software &amp; SaaS",
    body: "Secure copilots, code access and autonomous engineering agents.",
    color: "#FFB020",
  },
  {
    icon: Building2,
    title: "Enterprise AI",
    body: "Apply consistent AI policies across teams, models and internal assistants.",
    color: "#7A52FF",
  },
  {
    icon: Bot,
    title: "AI-first companies",
    body: "Give autonomous agents access to tools — without giving them unlimited trust.",
    color: "#FF6E6E",
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" data-testid="use-cases" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E5FF]">
            Where it fits
          </span>
          <h2 className="font-display mt-4 text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter text-white">
            Real teams.
            <br />
            <span className="text-[#a1a1aa]">Real risk. Real AI.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {cases.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                data-testid={`usecase-${i}`}
                className="beam-border rounded-2xl p-7 md:p-8"
              >
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10"
                  style={{ background: `linear-gradient(135deg, ${c.color}22, transparent)` }}
                >
                  <Icon className="h-5 w-5" style={{ color: c.color }} strokeWidth={1.4} />
                </div>
                <h3
                  className="font-display mt-5 text-xl font-medium text-white"
                  dangerouslySetInnerHTML={{ __html: c.title }}
                />
                <p className="mt-3 text-sm text-[#a1a1aa] leading-relaxed">{c.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
