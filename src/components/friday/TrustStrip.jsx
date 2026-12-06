import { Fingerprint, Lock, EyeOff, Route, Bot, Wrench, GaugeCircle, ScrollText } from "lucide-react";

const items = [
  { icon: Fingerprint, label: "Identity-aware" },
  { icon: Lock,        label: "ABAC / ReBAC" },
  { icon: EyeOff,      label: "PII & Secret Protection" },
  { icon: Route,       label: "Model-Agnostic" },
  { icon: Bot,         label: "Agent-Aware" },
  { icon: Wrench,      label: "Tool / MCP IAM" },
  { icon: GaugeCircle, label: "Policy-Based Routing" },
  { icon: ScrollText,  label: "Audit by Design" },
];

export default function TrustStrip() {
  const loop = [...items, ...items];
  return (
    <section data-testid="trust-strip" className="border-y border-white/5 bg-[#0a0a0e]/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a1a1aa] text-center mb-6">
          One control plane. Identity, models, agents, tools.
        </p>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-24 z-10 bg-gradient-to-r from-[#030305] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-24 z-10 bg-gradient-to-l from-[#030305] to-transparent pointer-events-none" />
          <div className="flex marquee-track w-max gap-10">
            {loop.map((it, i) => {
              const Icon = it.icon;
              return (
                <div
                  key={i}
                  data-testid={`trust-badge-${i}`}
                  className="flex items-center gap-2.5 text-[#a1a1aa]/80 hover:text-white transition-colors"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.4} />
                  <span className="font-mono text-xs tracking-wide whitespace-nowrap">
                    {it.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
