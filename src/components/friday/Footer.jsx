import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer data-testid="footer" className="border-t border-white/5 bg-[#030305]">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#00E5FF]/20 to-[#7A52FF]/20 border border-white/10">
                <Shield className="h-4 w-4 text-[#00E5FF]" />
              </span>
              <span className="font-display text-lg font-medium tracking-tight text-white">
                Friday
              </span>
            </div>
            <p className="mt-4 text-sm text-[#a1a1aa] max-w-sm leading-relaxed">
              Friday controls what AI can see and what AI can do — across
              cloud, private and on-prem environments.
            </p>
          </div>

          <FooterCol
            title="Product"
            items={[
              { label: "Problem", href: "#problem" },
              { label: "Capabilities", href: "#capabilities" },
              { label: "Environments", href: "#environments" },
              { label: "Ecosystem", href: "#ecosystem" },
              { label: "Dashboard", href: "#dashboard" },
            ]}
          />
          <FooterCol
            title="Company"
            items={[
              { label: "Use cases", href: "#use-cases" },
              { label: "Built today", href: "#built" },
              { label: "Waitlist", href: "#waitlist" },
              { label: "Talk to us", href: "mailto:mishra.vaibhav6@gmail.com" },
            ]}
          />
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a1a1aa]">
            © {new Date().getFullYear()} Friday Systems, Inc. · All rights reserved
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a1a1aa]">
            secure · sovereign · policy-driven
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a1a1aa]">{title}</div>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <a href={i.href} className="text-sm text-white/80 hover:text-[#00E5FF] transition-colors">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
