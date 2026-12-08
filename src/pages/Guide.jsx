import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { agentAuthorization, docsUrl, piiMasking } from "@/site-pages.mjs";

export default function Guide({ page }) {
  const isAgent = page === agentAuthorization;
  const related = isAgent ? piiMasking : agentAuthorization;
  return (
    <article className="relative mx-auto max-w-5xl px-6 pb-24 pt-32 md:px-10 md:pt-40" aria-labelledby="guide-title">
      <header className="mb-10 border-b border-white/10 pb-10">
        <a href="/#guides" className="inline-flex items-center gap-2 text-sm text-[#a1a1aa] hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> FridayGate guides
        </a>
        <p className="mt-9 font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E5FF]">
          {isAgent ? "Agent security" : "Data protection"}
        </p>
        <h1 id="guide-title" className="font-display mt-3 text-4xl font-light tracking-tight sm:text-6xl">
          {page.heading}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a1a1aa] md:text-lg">{page.summary}</p>
      </header>

      <div className="space-y-12">
        {isAgent ? <AgentGuide /> : <DataGuide />}
        <section className="rounded-2xl border border-white/10 bg-[#0a0a0e] p-6 md:p-8">
          <h2 className="font-display text-2xl">Try it in a demo workspace</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
            Use approved demo identities and synthetic inputs. The public walkthrough shows what to run
            and what to look for in the decision log.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a className="inline-flex items-center gap-1.5 text-[#00E5FF] underline underline-offset-4" href={new URL("demo-examples", docsUrl).href}>
              Open the demo walkthrough <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a className="text-white underline underline-offset-4" href="/#waitlist">Request early access</a>
          </div>
        </section>
        <a href={related.path} className="inline-flex items-center gap-2 text-sm text-[#00E5FF] underline underline-offset-4">
          Related guide: {related.heading} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function Section({ title, children }) {
  return (
    <section>
      <h2 className="font-display text-2xl sm:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#a1a1aa] md:text-base">{children}</div>
    </section>
  );
}

function Example({ label, children }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0a0a0e] p-4 sm:p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00E5FF]">{label}</p>
      <pre className="mt-2 whitespace-pre-wrap break-words text-sm text-white"><code>{children}</code></pre>
    </div>
  );
}

function AgentGuide() {
  return (
    <>
      <Section title="A tool proposal is not permission">
        <p>Agent runtimes choose what to propose. FridayGate checks which identity the agent acts for, its effective scopes, the workspace, and the tool policy before the tool can run.</p>
        <p>Grant read and write access separately. Being allowed to inspect a repository doesn’t make an agent eligible to change it.</p>
      </Section>
      <Section title="Example: Review a pull request without granting merge access">
        <Example label="User request">Review the demo pull request and propose merging it if the checks pass.</Example>
        <Example label="Proposed tool and policy decision">{"github.mergePullRequest → HIGH risk → REQUIRE_APPROVAL"}</Example>
        <Example label="Example response">Agent paused for a policy-required approval.</Example>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong className="text-white">Allow:</strong> A permitted read can proceed within the authorized workspace and scope.</li>
          <li><strong className="text-white">Deny:</strong> The action does not run if the relevant tenant, scope, or policy check fails.</li>
          <li><strong className="text-white">Require approval:</strong> An administrator reviews the proposed action. If approved, FridayGate checks authorization again before execution. A rejection stops the action.</li>
        </ol>
        <p>The GitHub code-change demo is simulated. It demonstrates the approval boundary without merging a real pull request.</p>
      </Section>
      <Section title="What to verify in the dashboard">
        <p>Look for the agent run, proposed tool, risk level, and approval status. An approval is evidence that a human reviewed a proposal, not permission to bypass a later policy change.</p>
      </Section>
    </>
  );
}

function DataGuide() {
  return (
    <>
      <Section title="What reaches the model?">
        <p>FridayGate scans incoming prompts for supported sensitive formats. When policy allows inference, recognized PII can be replaced with placeholders before the prompt is sent. General questions can still be answered without revealing the original value.</p>
        <Example label="User request">My IP is 192.0.2.42. What is an IP address?</Example>
        <Example label="Masked text the model can receive">My IP is [IP_ADDRESS_1]. What is an IP address?</Example>
        <Example label="Example response">An IP address identifies a device on a network. Your example appears here as [IP_ADDRESS_1].</Example>
        <p>The IP is reserved for documentation. The prompt shown is an example, not live traffic; exact reply wording varies by model.</p>
      </Section>
      <Section title="Masking and provider eligibility are separate">
        <p>Masking an email, phone number, or IP address doesn’t permit a cloud route by itself. Policy can still require a private model or deny the request. If no eligible private model is available for a private-only request, FridayGate stops rather than sending it to a hosted provider.</p>
      </Section>
      <Section title="Check the response and the audit record">
        <p>The reply is inspected before release so supported sensitive values can be redacted. In Admin → Logs, look for the policy result, the finding type (for this example, IP_ADDRESS), and the output redaction status. An allowed decision doesn’t, by itself, mean a model call succeeded.</p>
        <p>Masking covers the supported formats the scanner recognizes. It does not replace limiting what users share in the first place.</p>
      </Section>
    </>
  );
}
