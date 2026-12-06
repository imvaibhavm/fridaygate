import { motion } from "framer-motion";
import { Fingerprint, Shield, GaugeCircle, HandCoins, ScrollText, Database, Cpu, Wrench } from "lucide-react";

const verbs = [
  { icon: Fingerprint, label: "Identify", color: "var(--accent-cyan)" },
  { icon: Shield,      label: "Protect",  color: "var(--accent-amber)" },
  { icon: GaugeCircle, label: "Control",  color: "var(--accent-violet)" },
  { icon: HandCoins,   label: "Approve",  color: "var(--accent-green)" },
  { icon: ScrollText,  label: "Audit",    color: "var(--text-secondary)" },
];

const targets = [
  { icon: Database, label: "Data",    tone: "var(--accent-amber)" },
  { icon: Cpu,      label: "Models",  tone: "var(--accent-cyan)" },
  { icon: Wrench,   label: "Actions", tone: "var(--accent-red)" },
];

export default function IntroFriday() {
  return (
    <section id="friday" data-testid="intro-friday" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E676]">
              Meet Friday
            </span>
            <h2 className="font-display mt-4 text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter text-white">
              One security layer
              <br />
              <span className="text-[#a1a1aa]">around your AI.</span>
            </h2>
            <p className="mt-6 text-[#a1a1aa] text-base md:text-lg leading-relaxed max-w-lg">
              Friday sits between your people, AI models, company data and
              autonomous agents — applying security policies before information
              is shared or actions are taken.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {verbs.map((v) => {
                const Icon = v.icon;
                return (
                  <div
                    key={v.label}
                    data-testid={`verb-${v.label.toLowerCase()}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5"
                  >
                    <Icon className="h-3.5 w-3.5" style={{ color: v.color }} strokeWidth={1.6} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/90">
                      {v.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.03] to-transparent p-6 md:p-10 backdrop-blur-md">
              <svg viewBox="0 0 600 360" className="w-full h-auto" role="img" aria-label="Friday hub branching to Data, Models, Actions">
                <defs>
                  <radialGradient id="if-hub" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Friday hub */}
                <g transform="translate(300,110)">
                  <circle r="100" fill="url(#if-hub)" opacity="0.4" />
                  <circle r="72" fill="var(--bg-surface-1)" stroke="var(--accent-cyan)" strokeWidth="2" />
                  <circle r="72" fill="none" stroke="var(--accent-cyan)" strokeWidth="0.7">
                    <animate attributeName="r" values="72;90;72" dur="2.6s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0;0.6" dur="2.6s" repeatCount="indefinite" />
                  </circle>
                  <text y="-3" textAnchor="middle" fill="var(--text-primary)" fontSize="22" fontFamily="Outfit,sans-serif" fontWeight="500">Friday</text>
                  <text y="18" textAnchor="middle" fill="var(--accent-cyan)" fontSize="9" fontFamily="JetBrains Mono,monospace" style={{letterSpacing:"0.22em",textTransform:"uppercase"}}>security layer</text>
                </g>

                {/* Three branches */}
                {targets.map((t, i) => {
                  const x = 130 + i * 170;
                  const y = 300;
                  return (
                    <g key={t.label}>
                      <path d={`M 300 182 C 300 230, ${x} 240, ${x} ${y - 30}`} fill="none" stroke="var(--white-f)" strokeWidth="1" />
                      <path d={`M 300 182 C 300 230, ${x} 240, ${x} ${y - 30}`} fill="none" stroke={t.tone} strokeOpacity="0.5" strokeWidth="1.2" className="flow-dash" />
                      <g transform={`translate(${x},${y})`}>
                        <rect x="-52" y="-24" width="104" height="48" rx="10" fill="var(--bg-surface-1)" stroke={t.tone} strokeOpacity="0.5" />
                        <foreignObject x="-10" y="-18" width="20" height="20">
                          <div xmlns="http://www.w3.org/1999/xhtml" style={{color:t.tone, display:'flex', width:'20px', height:'20px'}}>
                            <t.icon size={16} strokeWidth={1.5} />
                          </div>
                        </foreignObject>
                        <text y="16" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontFamily="Outfit,sans-serif">{t.label}</text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
