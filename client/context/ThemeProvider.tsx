import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { useColorScheme as useSystemColorScheme } from "react-native";
import { Colors } from "@/constants/theme";

type ColorScheme = "light" | "dark";

interface ThemeContextValue {
  colorScheme: ColorScheme;
  theme: typeof Colors.light;
  isDark: boolean;
  setColorScheme: (s: ColorScheme) => void;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "voltbase:color-scheme";

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const system = useSystemColorScheme();
  const initial = (system === "dark" ? "dark" : "light") as ColorScheme;

  const [colorScheme, setColorSchemeState] = useState<ColorScheme>(initial);

  useEffect(() => {
    try {
      const raw = (globalThis as any).localStorage?.getItem(STORAGE_KEY);
      if (raw === "light" || raw === "dark") {
        setColorSchemeState(raw as ColorScheme);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      (globalThis as any).localStorage?.setItem(STORAGE_KEY, colorScheme);
    } catch {
      // ignore
    }
  }, [colorScheme]);

  const setColorScheme = useCallback((s: ColorScheme) => {
    setColorSchemeState(s);
  }, []);

  const toggleTheme = useCallback(() => {
    setColorSchemeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo(
    () => ({
      colorScheme,
      theme: Colors[colorScheme],
      isDark: colorScheme === "dark",
      setColorScheme,
      toggleTheme,
    }),
    [colorScheme, setColorScheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;
