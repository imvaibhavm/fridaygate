import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, Route, Bot, HandCoins, AlertOctagon, Check, X, ShieldAlert } from "lucide-react";

const TABS = [
  { id: "requests",  label: "Requests",       icon: Activity },
  { id: "policies",  label: "Policies",       icon: ShieldCheck },
  { id: "providers", label: "Providers",      icon: Route },
  { id: "agents",    label: "Agents",         icon: Bot },
  { id: "approvals", label: "Approvals",      icon: HandCoins },
  { id: "events",    label: "Security events",icon: AlertOctagon },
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
            <span className="text-[#a1a1aa]">for every AI decision.</span>
          </h2>
          <p className="mt-6 text-[#a1a1aa] text-base md:text-lg max-w-2xl leading-relaxed">
            Operational traces aren&apos;t authorization records. Friday keeps
            authoritative audit in PostgreSQL — separate from optional
            observability. Everything you need to reconstruct an event.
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
                console.friday.io / plane
              </span>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E676] pulse-dot" />
                <span className="font-mono text-[10px] text-[#00E676] uppercase tracking-widest">live</span>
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
    { time: "14:22:08", user: "aisha.k@", intent: "engineering",  cls: "public",       provider: "openrouter", model: "llama-3.1-70b", tokens: "1.2k", cost: "$0.004", decision: "allow" },
    { time: "14:21:53", user: "ravi.p@",  intent: "finance",       cls: "confidential", provider: "—",          model: "—",             tokens: "0",    cost: "$0",     decision: "deny" },
    { time: "14:21:47", user: "meera.s@", intent: "finance",       cls: "confidential", provider: "ollama",     model: "llama3-8b",     tokens: "820",  cost: "$0",     decision: "allow" },
    { time: "14:21:32", user: "dev.j@",   intent: "secrets",       cls: "secret",       provider: "—",          model: "—",             tokens: "0",    cost: "$0",     decision: "deny" },
    { time: "14:21:18", user: "sara.n@",  intent: "hr",            cls: "public",       provider: "gemini",     model: "gemini-1.5",    tokens: "540",  cost: "$0.002", decision: "allow" },
  ];
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left min-w-[840px]">
        <thead>
          <tr className="border-b border-white/5">
            {["time","user","intent","classification","provider","model","tokens","cost","decision"].map(h => (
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
              <td className="px-3 py-2.5 font-mono text-[11px] text-[#FFB020]">{r.cls}</td>
              <td className="px-3 py-2.5 font-mono text-[11px] text-[#a1a1aa]">{r.provider}</td>
              <td className="px-3 py-2.5 font-mono text-[11px] text-[#a1a1aa]">{r.model}</td>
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
    { rule: "interns.finance = deny",          model: "RBAC", scope: "tenant:acme", tone: "#7A52FF" },
    { rule: "classification:secret → local",   model: "ABAC", scope: "global",       tone: "#00E5FF" },
    { rule: "owner-of(doc) → allow read",      model: "ReBAC", scope: "eng docs",    tone: "#00E676" },
    { rule: "cost > $0.02 → cheap model",      model: "ABAC", scope: "tenant:acme", tone: "#FFB020" },
    { rule: "output pii → redact",             model: "OBLIG", scope: "global",     tone: "#FFB020" },
    { rule: "tool:mergePR → require_approval", model: "ABAC", scope: "eng agent",   tone: "#FFB020" },
  ];
  return (
    <ul className="divide-y divide-white/5">
      {rules.map((r,i)=>(
        <li key={i} className="py-3 grid grid-cols-1 md:grid-cols-4 items-center gap-2">
          <span className="font-mono text-[12px] text-white">{r.rule}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{color:r.tone}}>{r.model}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">{r.scope}</span>
          <span className="md:text-right"><DecisionPill v="allow" /></span>
        </li>
      ))}
    </ul>
  );
}

function ProvidersTab() {
  const provs = [
    { name: "Cloudflare Workers AI", health: "healthy", priority: 1, region: "global",  tone: "#00E676" },
    { name: "OpenRouter",            health: "healthy", priority: 2, region: "global",  tone: "#00E676" },
    { name: "Gemini",                health: "healthy", priority: 3, region: "us-c1",   tone: "#00E676" },
    { name: "Hugging Face",          health: "degraded",priority: 4, region: "eu-w1",   tone: "#FFB020" },
    { name: "Ollama (private)",      health: "healthy", priority: 1, region: "vpc",     tone: "#00E5FF" },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {provs.map((p,i)=>(
        <div key={i} className="rounded-xl border border-white/8 bg-black/30 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{background:p.tone, boxShadow:`0 0 10px ${p.tone}`}} />
              <span className="font-display text-sm text-white">{p.name}</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{color:p.tone}}>{p.health}</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px] text-[#a1a1aa] uppercase tracking-[0.18em]">
            <div>priority · <span className="text-white">{p.priority}</span></div>
            <div>region · <span className="text-white">{p.region}</span></div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AgentsTab() {
  const agents = [
    { run: "run_c8a1", agent: "eng-agent",     steps: 12, tools: 4, scopes: "github.read, slack.write", status: "running", tone:"#00E5FF" },
    { run: "run_c89f", agent: "finance-agent", steps: 6,  tools: 1, scopes: "sql.read",                  status: "done",    tone:"#00E676" },
    { run: "run_c89c", agent: "support-agent", steps: 3,  tools: 2, scopes: "zendesk.read, slack.write",status: "paused",  tone:"#FFB020" },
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
  const approvals = [
    { tool: "github.mergePullRequest", risk: "HIGH", requester: "aisha.k@", agent: "eng-agent", tone: "#FFB020" },
    { tool: "db.deleteRow",            risk: "HIGH", requester: "auto",     agent: "finance-agent", tone: "#FF6E6E" },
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
          <div className="mt-3 flex gap-2">
            <button className="inline-flex items-center gap-1 rounded-md bg-[#00E676]/10 border border-[#00E676]/25 text-[#00E676] px-3 py-1 text-[11px] font-mono">
              <Check className="h-3 w-3" /> approve
            </button>
            <button className="inline-flex items-center gap-1 rounded-md bg-red-500/10 border border-red-500/25 text-red-400 px-3 py-1 text-[11px] font-mono">
              <X className="h-3 w-3" /> reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function EventsTab() {
  const events = [
    { t: "14:22", type: "output redaction", detail: "api key leaked in response · redacted",   tone: "#FFB020", icon: ShieldAlert },
    { t: "14:21", type: "policy denial",    detail: "intern requested finance intent · denied",tone: "#FF6E6E", icon: X },
    { t: "14:19", type: "prompt injection", detail: "detected in retrieved rag chunk · blocked", tone: "#7A52FF", icon: ShieldAlert },
    { t: "14:18", type: "secret",           detail: "stripe key in input · redacted",           tone: "#FF6E6E", icon: ShieldAlert },
  ];
  return (
    <ul className="divide-y divide-white/5">
      {events.map((e,i)=>{
        const Icon = e.icon;
        return (
          <li key={i} className="py-3 flex items-center gap-3">
            <Icon className="h-4 w-4" style={{color:e.tone}} />
            <span className="font-mono text-[11px] text-[#a1a1aa]">{e.t}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{color:e.tone}}>{e.type}</span>
            <span className="text-sm text-white">{e.detail}</span>
          </li>
        );
      })}
    </ul>
  );
}
