import { ArrowUpRight } from "lucide-react";
import { guides } from "@/site-pages.mjs";

export default function GuideLinks() {
  return (
    <section id="guides" aria-labelledby="guides-title" className="border-t border-white/5 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E5FF]">
          Product guides
        </span>
        <h2 id="guides-title" className="font-display mt-4 max-w-xl text-3xl sm:text-5xl">
          What FridayGate checks before AI acts
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {guides.map(({ path, heading, summary }) => (
            <a key={path} href={path}
              className="group rounded-2xl border border-white/10 bg-[#0a0a0e] p-6 transition-colors hover:border-[#00E5FF]/40">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl md:text-2xl">{heading}</h3>
                <ArrowUpRight aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#00E5FF] group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">{summary}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
