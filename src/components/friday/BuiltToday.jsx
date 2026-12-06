const chips = [
  "Auth0 SSO via OIDC",
  "Workspace roles & user import",
  "PII & credential masking",
  "Response inspection & redaction",
  "Policy-based model selection",
  "Private-only routing",
  "Policy-checked fallback",
  "Workspace MCP catalog",
  "Agent runs & approval history",
  "24-hour, 7-day & 30-day metrics",
  "Tenant-scoped decision logs",
  "Token & estimated cost visibility",
];

export default function BuiltToday() {
  return (
    <section id="built" data-testid="built" className="relative py-20 md:py-24 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E676]">
              Built today
            </span>
            <h2 className="font-display mt-3 text-3xl md:text-4xl lg:text-5xl font-light tracking-tighter text-white">
              Working software.{" "}
              <span className="text-[#a1a1aa]">Not slideware.</span>
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a1a1aa]">
            v0.1 · private preview
          </span>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {chips.map((c, i) => (
            <span
              key={c}
              data-testid={`built-chip-${i}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-white/85 hover:border-[#00E676]/30 hover:text-white transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#00E676]" />
              {c}
            </span>
          ))}
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#a1a1aa]">
          Code-change approvals can be explored in a simulated workflow. MCP listings control availability in
          the workspace; they don&apos;t connect external accounts on their own. Broader phone-format masking
          and mixed-request policy checks are in testing.
        </p>
      </div>
    </section>
  );
}
