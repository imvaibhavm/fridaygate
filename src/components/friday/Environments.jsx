import { motion } from "framer-motion";
import { Cloud, Server, Building2, Shield } from "lucide-react";

const envs = [
  {
    icon: Cloud,
    tag: "Cloud",
    tone: "#00E5FF",
    title: "Cloud AI",
    body: "Cloudflare · OpenRouter · Gemini · hosted models",
  },
  {
    icon: Server,
    tag: "Private",
    tone: "#7A52FF",
    title: "Private VPC",
    body: "Private model endpoints · configuration required",
  },
  {
    icon: Building2,
    tag: "On-Prem",
    tone: "#00E676",
    title: "On-Prem",
    body: "Ollama · local inference",
  },
];

export default function Environments() {
  return (
    <section id="environments" data-testid="environments" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E676]">
            Any environment
          </span>
          <h2 className="font-display mt-4 text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter text-white">
            Your AI can run anywhere.
            <br />
            <span className="text-[#a1a1aa]">Your security policy stays the same.</span>
          </h2>
          <p className="mt-6 text-[#a1a1aa] text-base md:text-lg max-w-2xl leading-relaxed">
            Apply the same rules to approved cloud and private models. When a request needs a private model,
            Friday stops if none is eligible instead of sending the request to the cloud.
          </p>
        </div>

        {/* Friday spanning bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 relative rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.03] to-transparent p-6 md:p-10"
        >
          {/* Friday bar */}
          <div className="relative">
            <div className="rounded-xl border border-[#00E5FF]/25 bg-[#00E5FF]/[0.04] px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#00E5FF]/25 to-[#7A52FF]/25 border border-white/10">
                  <Shield className="h-4 w-4 text-[#00E5FF]" />
                </span>
                <div>
                  <div className="font-display text-base text-white">Friday</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa]">
                    identity · data · policy · audit
                  </div>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00E676] hidden md:inline">
                one policy · everywhere
              </span>
            </div>

            {/* connectors */}
            <div className="hidden md:block absolute left-0 right-0 top-full h-8 pointer-events-none">
              <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="w-full h-full">
                <path d="M 16 0 L 16 20" stroke="rgba(0,229,255,0.4)" strokeWidth="0.3" />
                <path d="M 50 0 L 50 20" stroke="rgba(122,82,255,0.5)" strokeWidth="0.3" />
                <path d="M 84 0 L 84 20" stroke="rgba(0,230,118,0.4)" strokeWidth="0.3" />
              </svg>
            </div>
          </div>

          <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {envs.map((e, i) => {
              const Icon = e.icon;
              return (
                <motion.div
                  key={e.tag}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  data-testid={`env-${e.tag.toLowerCase()}`}
                  className="rounded-xl border border-white/8 bg-black/30 p-5"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10"
                      style={{ background: `linear-gradient(135deg, ${e.tone}22, transparent)` }}
                    >
                      <Icon className="h-5 w-5" style={{ color: e.tone }} strokeWidth={1.4} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: e.tone }}>
                      {e.tag}
                    </span>
                  </div>
                  <div className="font-display mt-4 text-lg text-white">{e.title}</div>
                  <div className="font-mono mt-1 text-[11px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                    {e.body}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-8 font-display text-base md:text-lg text-white text-center leading-snug">
            On-prem controls <span className="text-[#a1a1aa]">where AI runs.</span>{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(120deg,#00E5FF,#7A52FF)" }}
            >
              Friday controls what AI is allowed to know and do.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
