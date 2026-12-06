import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle({ compact = false }) {
  const { theme, toggle } = useTheme();
  const isLight = theme === "light";
  const nextLabel = isLight ? "dark" : "light";
  return (
    <div className="relative group">
      <button
        onClick={toggle}
        data-testid={compact ? "theme-toggle-mobile" : "theme-toggle"}
        aria-label={`Switch to ${nextLabel} mode`}
        className={`relative inline-flex items-center justify-center rounded-full border transition-all overflow-hidden ${
          compact ? "h-8 w-8" : "h-9 w-9"
        }`}
        style={{
          borderColor: isLight ? "rgba(46,37,28,0.15)" : "rgba(255,255,255,0.10)",
          background: isLight ? "rgba(46,37,28,0.03)" : "rgba(255,255,255,0.03)",
        }}
      >
        <Sun
          className={`h-4 w-4 absolute transition-all duration-500 ${
            isLight ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
          }`}
          style={{ color: "#B08856" }}
          strokeWidth={1.6}
        />
        <Moon
          className={`h-4 w-4 absolute transition-all duration-500 ${
            isLight ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
          }`}
          style={{ color: "#00E5FF" }}
          strokeWidth={1.6}
        />
      </button>
      <span
        data-testid="theme-toggle-tooltip"
        role="tooltip"
        className="pointer-events-none absolute top-full right-0 mt-2 whitespace-nowrap rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] opacity-0 translate-y-[-4px] group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
        style={{
          background: isLight ? "#EAE3D2" : "#0a0a0e",
          borderColor: isLight ? "rgba(46,37,28,0.15)" : "rgba(255,255,255,0.10)",
          color: isLight ? "#2E251C" : "#fafafa",
        }}
      >
        Switch to {nextLabel} mode
      </span>
    </div>
  );
}
