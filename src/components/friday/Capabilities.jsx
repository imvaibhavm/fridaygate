import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Fingerprint, EyeOff, GaugeCircle, Route, Bot, ScrollText,
  Check, X, ShieldAlert, HandCoins, User, ArrowRight, Sparkles,
} from "lucide-react";

export default function Capabilities() {
  return (
    <section id="capabilities" data-testid="capabilities" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E5FF]">
            Capabilities
          </span>
          <h2 className="font-display mt-4 text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter text-white">
            Six layers.
            <br />
            <span className="text-[#a1a1aa]">One security plane.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          <Card
            icon={Fingerprint}
            tag="Identity"
            tone="#00E5FF"
            title="Identity-aware AI"
            body="Sign in with enterprise SSO. Apply workspace roles, attributes and relationships to decide what each person or agent can access."
            hint="SSO · Workspace roles · Access policies"
            testid="cap-identity"
          >
            <IdentityViz />
          </Card>

          <Card
            icon={EyeOff}
            tag="Data"
            tone="#FFB020"
            title="Sensitive data protection"
            body="Mask recognized personal data and credentials before sending prompts to a model. Inspect completed replies and redact sensitive matches before release."
            hint="Input masking · Output inspection"
            testid="cap-data"
          >
            <MaskingViz />
          </Card>

          <Card
            icon={GaugeCircle}
            tag="Policy"
            tone="#7A52FF"
            title="Policy that shapes the request"
            body="Allow or block a request, or require safeguards such as masking, output inspection, a private model or human review."
            hint="Allow · Block · Protect · Route · Approve"
            testid="cap-policy"
          >
            <PolicyViz />
          </Card>

          <Card
            icon={Route}
            tag="Models"
            tone="#00E676"
            title="Policy-aware model routing"
            body="Route to configured models that meet policy. If one fails, try only an eligible fallback. Private-only requests never fall back to cloud."
            hint="Hosted models · Ollama · Safe fallback"
            testid="cap-models"
          >
            <RoutingViz />
          </Card>

          <Card
            icon={Bot}
            tag="Agents"
            tone="#FF6E6E"
            title="Agent security"
            body="Control which tools a workspace can enable. Review high-impact actions, then recheck permissions before an approved action can run."
            hint="Tool access · Human approval · Recheck"
            testid="cap-agents"
            wide
          >
            <AgentViz />
          </Card>

          <Card
            icon={ScrollText}
            tag="Audit"
            tone="#a1a1aa"
            title="Audit &amp; visibility"
            body="Review allowed and denied requests, sensitive data findings and output redactions. Follow the decision log for the reason, model, latency and usage."
            hint="Metrics · Decision logs · Cost visibility"
            testid="cap-audit"
            wide
          >
            <AuditViz />
          </Card>
        </div>
      </div>
    </section>
  );
}

function Card({ icon: Icon, tag, tone, title, body, hint, testid, wide, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      data-testid={testid}
      className={`beam-border rounded-2xl p-6 md:p-8 flex flex-col ${wide ? "md:col-span-2" : ""}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10"
            style={{ background: `linear-gradient(135deg, ${tone}22, transparent)` }}
          >
            <Icon className="h-5 w-5" style={{ color: tone }} strokeWidth={1.4} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: tone }}>
            {tag}
          </span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#a1a1aa] hidden md:inline-block">
          {hint}
        </span>
      </div>

      <h3 className="font-display mt-5 text-xl md:text-2xl font-medium text-white leading-tight">{title}</h3>
      <p className="mt-2 text-sm text-[#a1a1aa] leading-relaxed">{body}</p>

      <div className="mt-6 flex-1">{children}</div>
    </motion.div>
  );
}

/* ----- 1. Identity ----- */
function IdentityViz() {
  const rows = [
    { role: "Intern",   query: "Show payroll",        decision: "block",   tone: "#FF6E6E" },
    { role: "Engineer", query: "Explain a unit test", decision: "allow",   tone: "#00E676" },
    { role: "Finance",  query: "Analyse revenue",     decision: "protect", tone: "#FFB020" },
    { role: "Admin",    query: "Configure model",     decision: "allow",   tone: "#00E676" },
  ];
  return (
    <div className="rounded-xl border border-white/8 bg-black/30 divide-y divide-white/5">
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-12 items-center px-4 py-2.5 gap-2">
          <div className="col-span-3 flex items-center gap-2 min-w-0">
            <User className="h-3 w-3 text-[#a1a1aa] flex-shrink-0" />
            <span className="font-display text-[13px] text-white truncate">{r.role}</span>
          </div>
          <div className="col-span-6 font-mono text-[11px] text-[#a1a1aa] truncate">{r.query}</div>
          <div className="col-span-3 text-right">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-mono border"
              style={{ color: r.tone, borderColor: `${r.tone}44`, background: `${r.tone}10` }}
            >
              {r.decision}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ----- 2. Data masking ----- */
function MaskingViz() {
  const items = [
    { raw: "alex@example.com",       masked: "[EMAIL_1]",        tone: "#FFB020" },
    { raw: "API key (example)",      masked: "[API_KEY_1]",      tone: "#FF6E6E" },
    { raw: "192.0.2.42",             masked: "[IP_ADDRESS_1]",   tone: "#FFB020" },
  ];
  const [phase, setPhase] = useState("raw");
  useEffect(() => {
    const t = setInterval(() => setPhase((p) => (p === "raw" ? "masked" : "raw")), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="rounded-xl border border-white/8 bg-black/30 p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a1a1aa]">input</span>
        <ArrowRight className="h-3.5 w-3.5 text-[#00E5FF]" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a1a1aa]">what the model sees</span>
      </div>
      <div className="space-y-2">
        {items.map((it, i) => (
          <div key={i} className="grid grid-cols-2 gap-3 items-center">
            <div className="font-mono text-[12px] text-white/85 truncate">{it.raw}</div>
            <div className="font-mono text-[12px] text-right">
              <AnimatePresence mode="wait">
                <motion.span
                  key={phase + i}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="inline-block px-2 py-0.5 rounded border"
                  style={
                    phase === "masked"
                      ? { color: it.tone, borderColor: `${it.tone}44`, background: `${it.tone}10` }
                      : { color: "#a1a1aa", borderColor: "rgba(255,255,255,0.08)", background: "rgba(0,0,0,0.3)" }
                  }
                >
                  {phase === "masked" ? it.masked : "Inspecting…"}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----- 3. Policy ----- */
function PolicyViz() {
  const chips = [
    { label: "ALLOW",   tone: "#00E676" },
    { label: "BLOCK",   tone: "#FF6E6E" },
    { label: "PROTECT", tone: "#FFB020" },
    { label: "ROUTE",   tone: "#00E5FF" },
    { label: "APPROVE", tone: "#7A52FF" },
  ];
  return (
    <div className="rounded-xl border border-white/8 bg-black/30 p-4">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <PolicyRow k="user" v="Engineering" />
        <PolicyRow k="data" v="Confidential" />
        <PolicyRow k="request" v="External AI" />
        <PolicyRow k="model" v="—" />
      </div>
      <div className="mt-4 rounded-lg border border-[#7A52FF]/30 bg-[#7A52FF]/[0.06] p-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A52FF]">
          Friday decision
        </span>
        <span className="font-display text-sm text-white">Use private model</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {chips.map((c) => (
          <span
            key={c.label}
            className="font-mono text-[10px] uppercase tracking-[0.16em] rounded border px-2 py-0.5"
            style={{ color: c.tone, borderColor: `${c.tone}33`, background: `${c.tone}10` }}
          >
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}
function PolicyRow({ k, v }) {
  return (
    <div className="flex items-center justify-between font-mono text-[11px]">
      <span className="text-[#a1a1aa] uppercase tracking-[0.14em] text-[10px]">{k}</span>
      <span className="text-white">{v}</span>
    </div>
  );
}

/* ----- 4. Routing ----- */
function RoutingViz() {
  const models = [
    { name: "Cloudflare Workers AI", tone: "#00E676" },
    { name: "OpenRouter", tone: "#00E676" },
    { name: "Gemini",     tone: "#00E676" },
    { name: "Ollama (private)", tone: "#7A52FF" },
    { name: "Hugging Face", tone: "#00E5FF" },
  ];
  const [active, setActive] = useState(3);
  useEffect(() => {
    const seq = [0, 3, 4, 1, 3];
    let i = 0;
    const t = setInterval(() => { setActive(seq[i % seq.length]); i++; }, 1600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="rounded-xl border border-white/8 bg-black/30 p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa]">request</span>
        <ArrowRight className="h-3.5 w-3.5 text-[#00E5FF]" />
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00E5FF]">friday</span>
        <ArrowRight className="h-3.5 w-3.5 text-[#00E5FF]" />
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa]">model</span>
      </div>
      <div className="space-y-1.5">
        {models.map((m, i) => (
          <div
            key={m.name}
            className={`flex items-center justify-between rounded-md border px-3 py-1.5 transition-all ${
              i === active ? "bg-white/[0.06]" : "bg-transparent"
            }`}
            style={{
              borderColor: i === active ? `${m.tone}55` : "rgba(255,255,255,0.06)",
              boxShadow: i === active ? `0 0 24px -8px ${m.tone}80` : undefined,
            }}
          >
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: i === active ? m.tone : "rgba(255,255,255,0.15)" }}
              />
              <span className="font-display text-[13px] text-white">{m.name}</span>
            </div>
            {i === active && (
              <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: m.tone }}>
                selected
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----- 5. Agent security ----- */
function AgentViz() {
  return (
    <div className="rounded-xl border border-white/8 bg-black/30 p-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-4">
          <div className="rounded-lg border border-white/8 bg-white/[0.02] p-3">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-[#00E5FF]" />
              <span className="font-display text-sm text-white">AI Agent</span>
            </div>
            <div className="mt-2 font-mono text-[11px] text-[#a1a1aa]">proposes</div>
            <div className="mt-1 font-mono text-[12px] text-white">Merge a pull request</div>
            <div className="mt-1 font-mono text-[10px] text-[#a1a1aa]">Simulated code-change workflow</div>
          </div>
          <ArrowRight className="h-3.5 w-3.5 text-[#00E5FF] mx-auto my-2 rotate-90 lg:rotate-0" />
        </div>
        <div className="lg:col-span-8 grid grid-cols-3 gap-2">
          <Branch tone="#00E676" icon={Check} label="Allow" sub="scoped · logged" />
          <Branch tone="#FF6E6E" icon={X} label="Block" sub="out of scope" />
          <Branch tone="#FFB020" icon={HandCoins} label="Review" sub="approve · recheck" highlight />
        </div>
      </div>
    </div>
  );
}
function Branch({ tone, icon: Icon, label, sub, highlight }) {
  return (
    <div
      className={`rounded-lg border p-3 ${highlight ? "border-white/15" : "border-white/8"} bg-black/40`}
      style={highlight ? { boxShadow: `0 0 24px -8px ${tone}80` } : undefined}
    >
      <div className="flex items-center gap-1.5">
        <Icon className="h-3.5 w-3.5" style={{ color: tone }} />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: tone }}>
          {label}
        </span>
      </div>
      <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#a1a1aa]">{sub}</div>
    </div>
  );
}

/* ----- 6. Audit ----- */
function AuditViz() {
  const rows = [
    { user: "Finance",   action: "Analyse report",      model: "Private AI",  decision: "allowed",   tone: "#00E676", icon: Check },
    { user: "Engineer",  action: "Share API key",       model: "—",           decision: "protected", tone: "#FFB020", icon: ShieldAlert },
    { user: "Intern",    action: "Access payroll",      model: "—",           decision: "blocked",   tone: "#FF6E6E", icon: X },
    { user: "AI Agent",  action: "Merge production PR", model: "—",           decision: "approval",  tone: "#7A52FF", icon: HandCoins },
  ];
  const [live, setLive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setLive((i) => (i + 1) % rows.length), 1800);
    return () => clearInterval(t);
  }, [rows.length]);
  return (
    <div className="rounded-xl border border-white/8 bg-black/30 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00E676] pulse-dot" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa]">audit · sample feed</span>
        </div>
        <Sparkles className="h-3 w-3 text-[#00E5FF]" />
      </div>
      <div className="divide-y divide-white/5">
        {rows.map((r, i) => {
          const IconEl = r.icon;
          const isLive = live === i;
          return (
            <div
              key={i}
              className={`grid grid-cols-12 items-center px-4 py-2.5 gap-2 transition-colors ${isLive ? "bg-white/[0.03]" : ""}`}
            >
              <div className="col-span-3 font-display text-[13px] text-white truncate">{r.user}</div>
              <div className="col-span-5 font-mono text-[11px] text-[#a1a1aa] truncate">{r.action}</div>
              <div className="col-span-2 font-mono text-[11px] text-[#a1a1aa] truncate">{r.model}</div>
              <div className="col-span-2 text-right">
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-mono border"
                  style={{ color: r.tone, borderColor: `${r.tone}44`, background: `${r.tone}10` }}
                >
                  <IconEl className="h-3 w-3" />
                  {r.decision}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
