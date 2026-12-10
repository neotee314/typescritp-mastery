// ============================================================
// 06.4 — Typed React Context
// ============================================================
import React, { createContext, useContext, useState } from "react";

// ---------- Context type ----------
interface ThemeContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

// ---------- Create with undefined default ----------
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// ---------- Provider ----------
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ---------- Custom hook for safe consumption ----------
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

// ---------- Consumer component ----------
function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button onClick={toggleTheme}>
      Current: {theme} — click to toggle
    </button>
  );
}

// ---------- App with provider ----------
export default function App() {
  return (
    <ThemeProvider>
      <ThemeButton />
    </ThemeProvider>
  );
}