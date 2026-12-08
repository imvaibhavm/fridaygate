import "@/App.css";
import { Toaster } from "sonner";
import Landing from "@/pages/Landing";
import { ThemeProvider, useTheme } from "@/hooks/useTheme";
import Nav from "@/components/friday/Nav";
import Footer from "@/components/friday/Footer";
import Guide from "@/pages/Guide";
import { home, pageForPath } from "@/site-pages.mjs";

function AppToaster() {
  const { theme, c } = useTheme();
  return (
    <Toaster
      theme={theme}
      position="bottom-right"
      toastOptions={{
        style: {
          background: c.surface1,
          border: `1px solid ${c.borderSubtle}`,
          color: c.text,
        },
      }}
    />
  );
}

function App({ pathname = "/" }) {
  const page = pageForPath(pathname) ?? home;
  const isHome = page === home;
  return (
    <ThemeProvider>
      <div className="App">
        <div className="relative min-h-screen bg-[#030305] text-white noise">
          <Nav isHome={isHome} />
          <main>{isHome ? <Landing /> : <Guide page={page} />}</main>
          <Footer isHome={isHome} />
        </div>
        <AppToaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
