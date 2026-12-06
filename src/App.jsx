import "@/App.css";
import { Toaster } from "sonner";
import Landing from "@/pages/Landing";
import { ThemeProvider, useTheme } from "@/hooks/useTheme";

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

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Landing />
        <AppToaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
