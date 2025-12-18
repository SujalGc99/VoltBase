import { useContext } from "react";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/useColorScheme";
import { ThemeContext } from "../context/ThemeProvider";

export function useTheme() {
  const ctx = useContext(ThemeContext as any);
  if (ctx) return ctx;

  // fallback to system color scheme when ThemeProvider is not present
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = Colors[colorScheme ?? "light"];

  return {
    theme,
    isDark,
    colorScheme: colorScheme ?? "light",
    setColorScheme: (s: "light" | "dark") => {},
    toggleTheme: () => {},
  } as any;
}
