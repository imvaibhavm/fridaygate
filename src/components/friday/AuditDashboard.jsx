import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, Route, Bot, HandCoins, AlertOctagon, Check, X, ShieldAlert } from "lucide-react";

const TABS = [
  { id: "requests",  label: "Decision logs",  icon: Activity },
  { id: "policies",  label: "Policies",       icon: ShieldCheck },
  { id: "providers", label: "Providers",      icon: Route },
  { id: "agents",    label: "Agents",         icon: Bot },
  { id: "approvals", label: "Approvals",      icon: HandCoins },
  { id: "events",    label: "Security metrics", icon: AlertOctagon },
];

export default function AuditDashboard() {
  const [tab, setTab] = useState("requests");

  return (
    <section id="dashboard" data-testid="dashboard-preview" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E5FF]">
            Command console
          </span>
          <h2 className="font-display mt-4 text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter text-white">
            Security evidence
            <br />
            <span className="text-[#a1a1aa]">for your AI decisions.</span>
          </h2>
          <p className="mt-6 text-[#a1a1aa] text-base md:text-lg max-w-2xl leading-relaxed">
            See what policy allowed, what it blocked, and why. Track sensitive data findings, model connections
            and agent approvals for your workspace. Explore sample data below; this preview is not connected to a live workspace.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mt-14 relative"
        >
          <div
            aria-hidden
            className="absolute -inset-16 blur-3xl opacity-30 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(0,229,255,0.25), rgba(122,82,255,0.15) 40%, transparent 70%)",
            }}
          />
          <div className="relative rounded-2xl border border-white/10 bg-[#08080c] shadow-2xl overflow-hidden">
            {/* window chrome */}
            <div className="flex items-center justify-between border-b border-white/8 px-4 py-3 bg-[#0a0a0e]">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a44]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a44]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a44]" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa]">
                Friday / Security workspace
              </span>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E676] pulse-dot" />
                <span className="font-mono text-[10px] text-[#00E676] uppercase tracking-widest">preview</span>
              </div>
            </div>

            {/* tabs */}
            <div className="flex overflow-x-auto border-b border-white/5 bg-[#0a0a0e]">
              {TABS.map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTab(t.id)}
                    data-testid={`tab-${t.id}`}
                    className={`flex items-center gap-2 px-5 py-3.5 border-r border-white/5 whitespace-nowrap transition-colors ${
                      active
                        ? "text-white bg-[#12121a] border-b-2 border-b-[#00E5FF]"
                        : "text-[#a1a1aa] hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em]">{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-5 md:p-6">
              {tab === "requests" && <RequestsTab />}
              {tab === "policies" && <PoliciesTab />}
              {tab === "providers" && <ProvidersTab />}
              {tab === "agents" && <AgentsTab />}
              {tab === "approvals" && <ApprovalsTab />}
              {tab === "events" && <EventsTab />}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DecisionPill({ v }) {
  const map = {
    allow: "text-[#00E676] bg-[#00E676]/10 border-[#00E676]/25",
    deny:  "text-red-400 bg-red-500/10 border-red-500/25",
    approval: "text-[#FFB020] bg-[#FFB020]/10 border-[#FFB020]/25",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-mono border ${map[v]}`}>
      {v}
    </span>
  );
}

function RequestsTab() {
  const rows = [
    { time: "14:22:08", user: "Engineer", intent: "engineering", reason: "Policy passed",    pii: "—", provider: "OpenRouter", tokens: "1.2k", cost: "$0.004", decision: "allow" },
    { time: "14:21:53", user: "Intern",   intent: "finance",     reason: "Restricted role",  pii: "—", provider: "—",          tokens: "0",    cost: "$0",     decision: "deny" },
    { time: "14:21:47", user: "Finance",  intent: "finance",     reason: "Private only",     pii: "—", provider: "Ollama",     tokens: "820",  cost: "$0",     decision: "allow" },
    { time: "14:21:32", user: "Engineer", intent: "secrets",    reason: "Credential policy", pii: "API key", provider: "—",   tokens: "0",    cost: "$0",     decision: "deny" },
    { time: "14:21:18", user: "Admin",    intent: "general",    reason: "Input masked",     pii: "Email", provider: "Gemini",  tokens: "540",  cost: "$0.002", decision: "allow" },
  ];
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left min-w-[840px]">
        <thead>
          <tr className="border-b border-white/5">
            {["time","role","intent","reason","provider","data found","tokens","est. cost","decision"].map(h => (
              <th key={h} className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#a1a1aa]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
              <td className="px-3 py-2.5 font-mono text-[11px] text-[#a1a1aa]">{r.time}</td>
              <td className="px-3 py-2.5 text-xs text-white">{r.user}</td>
              <td className="px-3 py-2.5 font-mono text-[11px] text-[#00E5FF]">{r.intent}</td>
              <td className="px-3 py-2.5 font-mono text-[11px] text-[#FFB020]">{r.reason}</td>
              <td className="px-3 py-2.5 font-mono text-[11px] text-[#a1a1aa]">{r.provider}</td>
              <td className="px-3 py-2.5 font-mono text-[11px] text-[#a1a1aa]">{r.pii}</td>
              <td className="px-3 py-2.5 font-mono text-[11px] text-white">{r.tokens}</td>
              <td className="px-3 py-2.5 font-mono text-[11px] text-white">{r.cost}</td>
              <td className="px-3 py-2.5"><DecisionPill v={r.decision} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PoliciesTab() {
  const rules = [
    { rule: "Intern requests payroll",   model: "Role policy",     scope: "Finance",     decision: "deny",     tone: "#7A52FF" },
    { rule: "Eligible private model",   model: "Routing policy",  scope: "No cloud",    decision: "allow",    tone: "#00E5FF" },
    { rule: "Email in an allowed prompt",model: "Input masking",   scope: "Data",        decision: "allow",    tone: "#00E676" },
    { rule: "No eligible private model", model: "Routing policy",  scope: "No fallback", decision: "deny",     tone: "#FFB020" },
    { rule: "PII found in model reply",  model: "Output redaction",scope: "Data",        decision: "allow",    tone: "#FFB020" },
    { rule: "Agent proposes code merge",model: "Tool policy",      scope: "Code review", decision: "approval", tone: "#FFB020" },
  ];
  return (
    <ul className="divide-y divide-white/5">
      {rules.map((r,i)=>(
        <li key={i} className="py-3 grid grid-cols-1 md:grid-cols-4 items-center gap-2">
          <span className="font-mono text-[12px] text-white">{r.rule}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{color:r.tone}}>{r.model}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">{r.scope}</span>
          <span className="md:text-right"><DecisionPill v={r.decision} /></span>
        </li>
      ))}
    </ul>
  );
}

function ProvidersTab() {
  const provs = [
    { name: "Cloudflare Workers AI", status: "connected", route: "primary", type: "hosted",  tone: "#00E676" },
    { name: "OpenRouter",            status: "connected", route: "fallback", type: "hosted", tone: "#00E676" },
    { name: "Gemini",                status: "available", route: "—", type: "hosted",        tone: "#a1a1aa" },
    { name: "Hugging Face",          status: "available", route: "—", type: "hosted",        tone: "#a1a1aa" },
    { name: "Ollama",                status: "available", route: "—", type: "local",         tone: "#00E5FF" },
    { name: "OpenAI",                status: "available", route: "—", type: "hosted",        tone: "#a1a1aa" },
    { name: "Claude",                status: "available", route: "—", type: "hosted",        tone: "#a1a1aa" },
  ];
  return (
    <div>
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
        2 connected · 5 available to configure · 7 integrations
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {provs.map(p => (
          <div key={p.name} className="rounded-xl border border-white/8 bg-black/30 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{background:p.tone, boxShadow:`0 0 10px ${p.tone}`}} />
                <span className="font-display text-sm text-white">{p.name}</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{color:p.tone}}>{p.status}</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px] text-[#a1a1aa] uppercase tracking-[0.18em]">
              <div>route · <span className="text-white">{p.route}</span></div>
              <div>type · <span className="text-white">{p.type}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgentsTab() {
  const agents = [
    { run: "run_c8a1", agent: "Code review",     steps: 2, tools: 1, scopes: "Repository read", status: "running", tone:"#00E5FF" },
    { run: "run_c89f", agent: "Code search",      steps: 3, tools: 1, scopes: "Repository read", status: "done",    tone:"#00E676" },
    { run: "run_c89c", agent: "Code change",     steps: 4, tools: 2, scopes: "Protected merge",  status: "paused",  tone:"#FFB020" },
  ];
  return (
    <ul className="divide-y divide-white/5">
      {agents.map((a,i)=>(
        <li key={i} className="py-3 grid grid-cols-1 md:grid-cols-5 items-center gap-2">
          <span className="font-mono text-[11px] text-[#a1a1aa]">{a.run}</span>
          <span className="font-display text-sm text-white">{a.agent}</span>
          <span className="font-mono text-[11px] text-[#a1a1aa]">steps · {a.steps} · tools · {a.tools}</span>
          <span className="font-mono text-[11px] text-[#a1a1aa] md:col-span-1 truncate">{a.scopes}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] md:text-right" style={{color:a.tone}}>{a.status}</span>
        </li>
      ))}
    </ul>
  );
}

function ApprovalsTab() {
  const [decision, setDecision] = useState({});
  const approvals = [
    { tool: "Demo repository · PR #382", risk: "HIGH", requester: "Engineer", agent: "Code review", tone: "#FFB020" },
    { tool: "Demo repository · PR #217", risk: "HIGH", requester: "Engineer", agent: "Code change", tone: "#FF6E6E" },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {approvals.map((a,i)=>(
        <div key={i} className="rounded-xl border border-white/8 bg-black/30 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[12px] text-white">{a.tool}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{color:a.tone}}>{a.risk}</span>
          </div>
          <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
            requester · <span className="text-white">{a.requester}</span> · agent · <span className="text-white">{a.agent}</span>
          </div>
          <div className="mt-3 flex min-h-7 gap-2">
            {decision[a.tool] ? (
              <p role="status" className="self-center font-mono text-[11px] text-[#a1a1aa]">
                {decision[a.tool] === "approved" ? "Demo approved · permissions would be rechecked" : "Demo rejected · action blocked"}
              </p>
            ) : (
              <>
                <button type="button" onClick={() => setDecision(prev => ({ ...prev, [a.tool]: "approved" }))} className="inline-flex items-center gap-1 rounded-md bg-[#00E676]/10 border border-[#00E676]/25 text-[#00E676] px-3 py-1 text-[11px] font-mono">
                  <Check className="h-3 w-3" /> approve
                </button>
                <button type="button" onClick={() => setDecision(prev => ({ ...prev, [a.tool]: "rejected" }))} className="inline-flex items-center gap-1 rounded-md bg-red-500/10 border border-red-500/25 text-red-400 px-3 py-1 text-[11px] font-mono">
                  <X className="h-3 w-3" /> reject
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function EventsTab() {
  const [period, setPeriod] = useState("24h");
  const samples = {
    "24h": { allowed: 92, denied: 28, findings: 17, redactions: 4 },
    "7d": { allowed: 580, denied: 104, findings: 86, redactions: 19 },
    "30d": { allowed: 2410, denied: 489, findings: 380, redactions: 73 },
  };
  const sample = samples[period];
  const events = [
    { t: "14:22", type: "output redaction", detail: "API key in reply · redacted before release", tone: "#FFB020", icon: ShieldAlert },
    { t: "14:21", type: "policy denial",    detail: "Intern requested payroll · blocked before inference", tone: "#FF6E6E", icon: X },
    { t: "14:19", type: "PII",              detail: "Email address in prompt · masked", tone: "#7A52FF", icon: ShieldAlert },
    { t: "14:18", type: "PII",              detail: "IP address in prompt · masked",    tone: "#00E5FF", icon: ShieldAlert },
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">Workspace activity</span>
        <div className="flex gap-2" role="group" aria-label="Sample metrics time range">
          {Object.keys(samples).map(range => (
            <button
              type="button"
              key={range}
              aria-pressed={period === range}
              onClick={() => setPeriod(range)}
              className={`rounded-md border px-2 py-1 font-mono text-[11px] ${period === range ? "border-[#00E5FF]/25 text-[#00E5FF]" : "border-white/10 text-[#a1a1aa]"}`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4" aria-live="polite">
        {[["Allowed", sample.allowed], ["Denied", sample.denied], ["Requests with PII", sample.findings], ["Redacted replies", sample.redactions]].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-white/8 bg-black/30 px-3 py-2">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[#a1a1aa]">{label}</dt>
            <dd className="mt-1 font-display text-lg text-white">{value.toLocaleString("en-US")}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-3 divide-y divide-white/5">
        {events.map(e => {
          const Icon = e.icon;
          return (
            <li key={e.t} className="py-3 flex items-center gap-3">
              <Icon className="h-4 w-4" style={{color:e.tone}} />
              <span className="font-mono text-[11px] text-[#a1a1aa]">{e.t}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{color:e.tone}}>{e.type}</span>
              <span className="text-sm text-white">{e.detail}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
