import { createContext, useContext, useEffect, useState } from "react";

const PALETTES = {
  dark: {
    cyan:   "#00E5FF",
    green:  "#00E676",
    amber:  "#FFB020",
    violet: "#7A52FF",
    red:    "#FF6E6E",
    text:   "#fafafa",
    textSecondary: "#a1a1aa",
    textMuted: "#4a4a55",
    bg:     "#030305",
    surface1: "#0a0a0e",
    surface2: "#12121a",
    surface3: "#08080c",
    borderSubtle: "rgba(255,255,255,0.06)",
    borderMedium: "rgba(255,255,255,0.10)",
    overlay:  "rgba(0,0,0,0.4)",
    overlay2: "rgba(0,0,0,0.3)",
    trackMuted: "rgba(255,255,255,0.15)",
  },
  light: {
    cyan:   "#4A8577",
    green:  "#7A9553",
    amber:  "#B08856",
    violet: "#8B6B9C",
    red:    "#B87461",
    text:   "#2E251C",
    textSecondary: "#7A6B5A",
    textMuted: "#A99D89",
    bg:     "#F4F1E8",
    surface1: "#EAE3D2",
    surface2: "#DDD5C2",
    surface3: "#EEE7D6",
    borderSubtle: "rgba(46,37,28,0.08)",
    borderMedium: "rgba(46,37,28,0.15)",
    overlay:  "rgba(46,37,28,0.05)",
    overlay2: "rgba(46,37,28,0.03)",
    trackMuted: "rgba(46,37,28,0.15)",
  },
};

const ThemeContext = createContext({
  theme: "dark",
  toggle: () => {},
  c: PALETTES.dark,
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");

  // hydrate from localStorage
  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("friday-theme") : null;
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  // apply class + persist
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("light", theme === "light");
    try { localStorage.setItem("friday-theme", theme); } catch {}
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const c = PALETTES[theme];

  return (
    <ThemeContext.Provider value={{ theme, toggle, c }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
