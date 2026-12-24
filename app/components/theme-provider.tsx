"use client";

import { createContext, useCallback, useContext, useSyncExternalStore, type PropsWithChildren } from "react";

type Theme = "light" | "dark";

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
} | null>(null);

const themeListeners = new Set<() => void>();

function isTheme(value: string | null | undefined): value is Theme {
  return value === "light" || value === "dark";
}

function getThemeSnapshot(): Theme {
  const value = document.documentElement.dataset.theme;
  return isTheme(value) ? value : "light";
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

function notifyThemeListeners() {
  themeListeners.forEach((listener) => listener());
}

function applyTheme(nextTheme: Theme, persist = true) {
  document.documentElement.dataset.theme = nextTheme;

  if (persist) {
    try {
      localStorage.setItem("infogrowth-theme", nextTheme);
    } catch (error) {
      console.error("Unable to save the theme preference.", error);
    }
  }

  notifyThemeListeners();
}

function handleStorage(event: StorageEvent) {
  if (event.key !== "infogrowth-theme") return;
  if (isTheme(event.newValue)) {
    applyTheme(event.newValue, false);
    return;
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light", false);
}

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);
  window.addEventListener("storage", handleStorage);

  return () => {
    themeListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const toggleTheme = useCallback(() => {
    applyTheme(getThemeSnapshot() === "dark" ? "light" : "dark");
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider.");
  return context;
}
