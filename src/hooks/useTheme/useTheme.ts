import { useCallback, useEffect, useSyncExternalStore } from "react";

export type ThemeMode = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "vrutik-theme";

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredMode(): ThemeMode {
  if (typeof window === "undefined") return "system";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return "system";
}

function resolveTheme(mode: ThemeMode): ResolvedTheme {
  return mode === "system" ? getSystemTheme() : mode;
}

function applyThemeToDom(resolved: ResolvedTheme) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", resolved === "dark");
}

let currentMode: ThemeMode = getStoredMode();
let currentResolved: ResolvedTheme = resolveTheme(currentMode);
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): ResolvedTheme {
  return currentResolved;
}

function getServerSnapshot(): ResolvedTheme {
  return "light";
}

function updateThemeMode(nextMode: ThemeMode) {
  currentMode = nextMode;
  currentResolved = resolveTheme(nextMode);
  applyThemeToDom(currentResolved);

  if (typeof window !== "undefined") {
    try {
      if (nextMode === "system") {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, nextMode);
      }
    } catch {
      // Ignore storage access errors
    }
  }
  notify();
}

/**
 * Synchronized theme hook supporting system preference by default,
 * plus explicit light/dark overrides shared across all components.
 */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const mode = getStoredMode();
    const resolved = resolveTheme(mode);
    currentMode = mode;
    if (currentResolved !== resolved) {
      currentResolved = resolved;
      notify();
    }
    applyThemeToDom(resolved);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = () => {
      if (currentMode === "system") {
        currentResolved = getSystemTheme();
        applyThemeToDom(currentResolved);
        notify();
      }
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, []);

  const setTheme = useCallback((nextMode: ThemeMode) => {
    updateThemeMode(nextMode);
  }, []);

  const toggleTheme = useCallback(() => {
    updateThemeMode(currentResolved === "dark" ? "light" : "dark");
  }, []);

  return { theme, mode: currentMode, setTheme, toggleTheme };
}
