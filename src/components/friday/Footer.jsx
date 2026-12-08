import Brand from "@/components/friday/Brand";
import { docsUrl, guides } from "@/site-pages.mjs";
import { contactHref } from "@/contact.mjs";

export default function Footer({ isHome }) {
  return (
    <footer data-testid="footer" className="border-t border-white/5 bg-[#030305]">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2"><Brand compact /></div>
            <p className="mt-4 text-sm text-[#a1a1aa] max-w-sm leading-relaxed">
              Friday controls what AI can see and what AI can do — across
              cloud, private and on-prem environments.
            </p>
          </div>

          <FooterCol
            title="Product"
            isHome={isHome}
            items={[
              { label: "Problem", href: "#problem" },
              { label: "Capabilities", href: "#capabilities" },
              { label: "Environments", href: "#environments" },
              { label: "Ecosystem", href: "#ecosystem" },
              { label: "Dashboard", href: "#dashboard" },
              { label: "Documentation", href: docsUrl },
            ]}
          />
          <FooterCol
            title="Company"
            isHome={isHome}
            items={[
              { label: "Use cases", href: "#use-cases" },
              { label: "Built today", href: "#built" },
              { label: "Waitlist", href: "#waitlist" },
              { label: "Talk to us", href: contactHref },
            ]}
          />
          <FooterCol
            title="Guides"
            isHome={isHome}
            items={guides.map(({ heading, path }) => ({ label: heading, href: path }))}
          />
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a1a1aa]">
            © Friday Systems, Inc. · All rights reserved
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a1a1aa]">
            secure · sovereign · policy-driven
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items, isHome }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a1a1aa]">{title}</div>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <a href={!isHome && i.href.startsWith("#") ? "/" + i.href : i.href} className="text-sm text-white/80 hover:text-[#00E5FF] transition-colors">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
