import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/friday/ThemeToggle";
import Brand from "@/components/friday/Brand";
import { docsUrl } from "@/site-pages.mjs";

const links = [
  { label: "Problem", href: "#problem" },
  { label: "Product", href: "#capabilities" },
  { label: "Environments", href: "#environments" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Guides", href: "#guides" },
  { label: "Docs", href: docsUrl },
];

export default function Nav({ isHome }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const href = (target) => !isHome && target.startsWith("#") ? "/" + target : target;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-[#030305]/70 border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 h-16 flex items-center justify-between">
        <a href={isHome ? "#top" : "/"} data-testid="nav-logo" className="flex items-center gap-2.5 shrink-0"><Brand /></a>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-7" aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.href}
              href={href(l.href)}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <a
            href={href("#waitlist")}
            data-testid="nav-cta-waitlist"
            className="text-sm font-medium text-[#030305] bg-[#00E5FF] hover:bg-[#33ecff] transition-colors px-4 py-2 rounded-full shadow-[0_0_30px_-8px_rgba(0,229,255,0.6)]"
          >
            Request early access
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle compact />
          <button
            onClick={() => setOpen((v) => !v)}
            data-testid="nav-mobile-toggle"
            className="text-white p-2"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/5 bg-[#030305]/95 backdrop-blur-xl">
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={href(l.href)}
                onClick={() => setOpen(false)}
                data-testid={`nav-mobile-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm text-[#a1a1aa] hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <a
              href={href("#waitlist")}
              onClick={() => setOpen(false)}
              data-testid="nav-mobile-cta-waitlist"
              className="text-sm font-medium text-[#030305] bg-[#00E5FF] px-4 py-2 rounded-full text-center"
            >
              Request early access
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
