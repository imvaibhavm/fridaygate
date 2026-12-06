import { motion } from "framer-motion";
import { Fingerprint, Cpu, Bot } from "lucide-react";

const groups = [
  {
    icon: Fingerprint,
    title: "Identity",
    color: "#00E5FF",
    items: ["Auth0 SSO", "OIDC", "Okta", "Microsoft Entra", "Keycloak"],
  },
  {
    icon: Cpu,
    title: "Models",
    color: "#00E676",
    items: ["Cloudflare Workers AI", "OpenRouter", "Gemini", "Hugging Face", "Ollama", "OpenAI", "Claude"],
  },
  {
    icon: Bot,
    title: "Agent & tool controls",
    color: "#FF6E6E",
    items: ["Agent runs", "Human approvals", "MCP catalog", "GitHub workflow demo"],
  },
];

export default function Ecosystem() {
  return (
    <section id="ecosystem" data-testid="ecosystem" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#7A52FF]">
            Ecosystem
          </span>
          <h2 className="font-display mt-4 text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter text-white">
            Built for the AI stack
            <br />
            <span className="text-[#a1a1aa]">you already use.</span>
          </h2>
          <p className="mt-6 text-[#a1a1aa] text-base md:text-lg max-w-2xl leading-relaxed">
            Use Auth0 for sign-in or configure a compatible OIDC provider. Connect supported hosted or private
            models, and decide which tool options are available in each workspace.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          {groups.map((g, i) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                data-testid={`ecosystem-group-${i}`}
                className="beam-border rounded-2xl p-7"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10"
                    style={{ background: `linear-gradient(135deg, ${g.color}22, transparent)` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: g.color }} strokeWidth={1.4} />
                  </div>
                  <span className="font-display text-lg text-white">{g.title}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a1a1aa] rounded border border-white/8 bg-white/[0.02] px-2 py-1"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
