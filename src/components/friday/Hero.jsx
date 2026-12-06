import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, Cloud, Server, Database, Bot, Wrench, User, Check, ShieldAlert, EyeOff, HandCoins, ScrollText } from "lucide-react";

const EVENTS = [
  { icon: Check,        label: "Identity verified",       tone: "var(--accent-green)" },
  { icon: EyeOff,       label: "Sensitive data protected", tone: "var(--accent-amber)" },
  { icon: Check,        label: "Approved model selected",  tone: "var(--accent-cyan)" },
  { icon: HandCoins,    label: "Agent action needs approval", tone: "var(--accent-amber)" },
  { icon: ScrollText,   label: "Request recorded",         tone: "var(--accent-violet)" },
];

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero"
      className="relative pt-32 md:pt-40 pb-24 md:pb-32 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full blur-3xl opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(122,82,255,0.22) 0%, rgba(0,229,255,0.08) 40%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <a
            href="#problem"
            data-testid="hero-pill"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs md:text-sm text-[#a1a1aa] backdrop-blur-md hover:border-[#00E5FF]/30 transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#00E5FF]" />
            <span className="font-mono uppercase tracking-[0.18em] text-[10px] md:text-[11px]">
              The security layer for enterprise AI
            </span>
          </a>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          data-testid="hero-headline"
          className="font-display mt-8 text-center text-5xl md:text-7xl lg:text-[92px] leading-[1.02] tracking-tighter font-light text-white"
        >
          Secure{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(120deg, #00E5FF 0%, #7A52FF 60%, #FFB020 100%)",
            }}
          >
            AI
          </span>{" "}
          before
          <br className="hidden md:block" /> it acts.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          data-testid="hero-subheadline"
          className="mx-auto mt-6 max-w-3xl text-center text-base md:text-lg text-[#a1a1aa] leading-relaxed"
        >
          Friday gives companies control over what AI can access, what
          sensitive data it can see, which models it can use, and what actions
          AI agents are allowed to perform.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-3 text-center font-mono text-[11px] md:text-xs text-[#00E5FF]/80 uppercase tracking-[0.22em]"
        >
          Across cloud · private · on-prem AI
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#waitlist"
            data-testid="hero-cta-primary"
            className="group inline-flex items-center gap-2 rounded-full bg-[#00E5FF] px-6 py-3 text-sm font-medium text-[#030305] shadow-[0_0_60px_-15px_rgba(0,229,255,0.7)] hover:bg-[#33ecff] transition-all"
          >
            Request early access
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#capabilities"
            data-testid="hero-cta-secondary"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white backdrop-blur-md hover:border-white/25 hover:bg-white/[0.06] transition-colors"
          >
            Explore Friday
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 md:mt-24 relative"
        >
          <div className="relative mx-auto max-w-6xl rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.03] to-transparent p-4 md:p-8 backdrop-blur-md">
            <HeroTopology />
            <EventFeed />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroTopology() {
  const branches = [
    { icon: Cloud,    label: "Cloud AI",       sub: "openai · claude · gemini", color: "var(--accent-cyan)",   y: 60 },
    { icon: Server,   label: "Private AI",     sub: "vpc · fine-tuned",         color: "var(--accent-violet)", y: 160 },
    { icon: Database, label: "Data",           sub: "identity-aware",           color: "var(--accent-amber)",  y: 260 },
    { icon: Bot,      label: "Agents",         sub: "with approvals",           color: "var(--accent-green)",  y: 360 },
    { icon: Wrench,   label: "Tools",          sub: "github · slack · db",      color: "var(--accent-red)",    y: 460 },
  ];
  return (
    <div className="relative w-full">
      <svg viewBox="0 0 1100 520" className="w-full h-auto" role="img" aria-label="Friday routing an AI request through policy to Cloud, Private, Data, Agents and Tools">
        <defs>
          <linearGradient id="branch-grad-h" x1="0" x2="1">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#00E676" stopOpacity="0.7" />
          </linearGradient>
          <radialGradient id="hub-glow-h" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left: person/agent */}
        <g transform="translate(70,260)">
          <circle r="34" fill="var(--bg-surface-1)" stroke="var(--white-g)" />
          <foreignObject x="-11" y="-11" width="22" height="22">
            <div xmlns="http://www.w3.org/1999/xhtml" style={{color:"var(--text-secondary)", display:'flex', width:'22px', height:'22px'}}>
              <User size={20} strokeWidth={1.4} />
            </div>
          </foreignObject>
          <text y="-46" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontFamily="Outfit,sans-serif">Employee · Agent</text>
          <text y="52" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="JetBrains Mono,monospace" style={{letterSpacing:"0.16em",textTransform:"uppercase"}}>request</text>
        </g>

        {/* Center: Friday hub */}
        <g transform="translate(370,260)">
          <circle r="90" fill="url(#hub-glow-h)" opacity="0.45" />
          <circle r="64" fill="var(--bg-surface-1)" stroke="var(--accent-cyan)" strokeWidth="2" />
          <circle r="64" fill="none" stroke="var(--accent-cyan)" strokeWidth="0.7">
            <animate attributeName="r" values="64;82;64" dur="2.8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0;0.6" dur="2.8s" repeatCount="indefinite" />
          </circle>
          <text y="-4" textAnchor="middle" fill="var(--text-primary)" fontSize="22" fontFamily="Outfit,sans-serif" fontWeight="500">Friday</text>
          <text y="18" textAnchor="middle" fill="var(--accent-cyan)" fontSize="9" fontFamily="JetBrains Mono,monospace" style={{letterSpacing:"0.2em",textTransform:"uppercase"}}>security layer</text>
        </g>

        {/* person → friday */}
        <line x1="108" y1="260" x2="306" y2="260" stroke="url(#branch-grad-h)" strokeWidth="1.4" className="flow-dash" />

        {/* Branches */}
        {branches.map((b) => (
          <g key={b.label}>
            <path d={`M 434 260 C 560 260, 630 ${b.y+10}, 790 ${b.y+10}`} fill="none" stroke="var(--white-f)" strokeWidth="1" />
            <path d={`M 434 260 C 560 260, 630 ${b.y+10}, 790 ${b.y+10}`} fill="none" stroke={b.color} strokeOpacity="0.55" strokeWidth="1.2" className="flow-dash" />
            {/* policy gate */}
            <g transform={`translate(620, ${b.y+10})`}>
              <rect x="-18" y="-9" width="36" height="18" rx="3" fill="var(--bg-surface-1)" stroke={b.color} strokeOpacity="0.5" />
              <text textAnchor="middle" y="3" fontSize="8" fill={b.color} fontFamily="JetBrains Mono,monospace" style={{letterSpacing:"0.16em",textTransform:"uppercase"}}>policy</text>
            </g>
            <g transform={`translate(840, ${b.y+10})`}>
              <rect x="-18" y="-18" width="36" height="36" rx="8" fill="var(--bg-surface-1)" stroke={b.color} strokeOpacity="0.55" />
              <foreignObject x="-9" y="-9" width="18" height="18">
                <div xmlns="http://www.w3.org/1999/xhtml" style={{color:b.color, display:'flex', width:'18px', height:'18px'}}>
                  <b.icon size={14} strokeWidth={1.5} />
                </div>
              </foreignObject>
            </g>
            <text x="880" y={b.y+8} fill="var(--text-primary)" fontSize="13" fontFamily="Outfit,sans-serif">{b.label}</text>
            <text x="880" y={b.y+24} fill="var(--text-secondary)" fontSize="10" fontFamily="JetBrains Mono,monospace" style={{letterSpacing:"0.14em",textTransform:"uppercase"}}>{b.sub}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function EventFeed() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % EVENTS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="mt-4 rounded-xl border border-white/8 bg-black/40 px-4 py-3">
      <div className="flex items-center gap-3 font-mono text-[11px]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00E676] pulse-dot" />
        <span className="text-[#a1a1aa] uppercase tracking-[0.22em] text-[10px] whitespace-nowrap">
          live · req_9f2a
        </span>
        <span className="text-white/20">/</span>
        <div className="relative flex-1 h-5 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 flex items-center gap-2"
            >
              {(() => {
                const E = EVENTS[idx];
                const Icon = E.icon;
                return (
                  <>
                    <Icon className="h-3.5 w-3.5" style={{ color: E.tone }} />
                    <span style={{ color: E.tone }} className="whitespace-nowrap">{E.label}</span>
                  </>
                );
              })()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
