import { Platform } from "react-native";

// New minimal, accessible theme designed for clarity, touch, and fast feedback.
const primaryTeal = "#14B8A6"; // calm modern teal
const primaryTealDark = "#0E9488";
const accentGreen = "#10B981"; // success
const neutralGray = "#6B7280"; // secondary
const errorMuted = "#F87171"; // gentle error

export const Colors = {
  light: {
    text: "#0F1720",
    textSecondary: "#4B5563",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9CA3AF",
    tabIconSelected: primaryTeal,
    link: primaryTeal,
    primary: primaryTeal,
    accent: accentGreen,
    backgroundRoot: "#F8FAFC",
    backgroundDefault: "#FFFFFF",
    backgroundSecondary: "#F3F4F6",
    backgroundTertiary: "#EFF6F5",
    border: "#E6E9EB",
    infoBackground: "#ECFEF7",
    cardBackground: "#FFFFFF",
    searchBackground: "#F1F5F9",
    ratingColor: "#FBBF24",
    error: errorMuted,
  },
  dark: {
    text: "#E6EEF0",
    textSecondary: "#98A0A6",
    buttonText: "#0F1720",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: primaryTealDark,
    link: primaryTealDark,
    primary: primaryTealDark,
    accent: accentGreen,
    backgroundRoot: "#0B1220",
    backgroundDefault: "#0F1720",
    backgroundSecondary: "#111419",
    backgroundTertiary: "#15181B",
    border: "#1F2428",
    infoBackground: "#042F1F",
    cardBackground: "#0F1720",
    searchBackground: "#111419",
    ratingColor: "#FBBF24",
    error: "#FCA5A5",
  },
};

export const Spacing = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  "2xl": 32,
  "3xl": 40,
  "4xl": 48,
  "5xl": 56,
  inputHeight: 52,
  buttonHeight: 56,
};

export const BorderRadius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  "2xl": 32,
  full: 9999,
};

export const Typography = {
  largeTitle: { fontSize: 30, fontWeight: "700" as const },
  title: { fontSize: 22, fontWeight: "600" as const },
  headline: { fontSize: 18, fontWeight: "600" as const },
  h1: { fontSize: 28, fontWeight: "700" as const },
  h2: { fontSize: 24, fontWeight: "700" as const },
  h3: { fontSize: 20, fontWeight: "600" as const },
  h4: { fontSize: 18, fontWeight: "600" as const },
  body: { fontSize: 16, fontWeight: "400" as const },
  button: { fontSize: 16, fontWeight: "600" as const },
  small: { fontSize: 13, fontWeight: "400" as const },
  caption: { fontSize: 13, fontWeight: "400" as const },
  link: { fontSize: 16, fontWeight: "400" as const },
};

export const Fonts = Platform.select({
  ios: { sans: "system-ui", serif: "ui-serif", rounded: "ui-rounded", mono: "ui-monospace" },
  default: { sans: "normal", serif: "serif", rounded: "normal", mono: "monospace" },
  web: { sans: "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif", serif: "Georgia, 'Times New Roman', serif", rounded: "'SF Pro Rounded', ui-rounded", mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace" },
});

export const Elevation = {
  low: { shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  medium: { shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
};

export default {
  Colors,
  Spacing,
  BorderRadius,
  Typography,
  Fonts,
  Elevation,
};
