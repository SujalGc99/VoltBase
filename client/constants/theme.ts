import { Platform } from "react-native";

const primaryPurple = "#6366F1";
const primaryPurpleDark = "#818CF8";
const accentPurple = "#8B5CF6";

export const Colors = {
  light: {
    text: "#111827",
    textSecondary: "#6B7280",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9CA3AF",
    tabIconSelected: primaryPurple,
    link: primaryPurple,
    primary: primaryPurple,
    accent: accentPurple,
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#F8F7FC",
    backgroundSecondary: "#F0EFFA",
    backgroundTertiary: "#E8E7F5",
    border: "#E5E7EB",
    infoBackground: "#EEF2FF",
    cardBackground: "#FFFFFF",
    searchBackground: "#F3F4F6",
    ratingColor: "#FBBF24",
  },
  dark: {
    text: "#ECEDEE",
    textSecondary: "#9BA1A6",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: primaryPurpleDark,
    link: primaryPurpleDark,
    primary: primaryPurpleDark,
    accent: accentPurple,
    backgroundRoot: "#1F2123",
    backgroundDefault: "#2A2C2E",
    backgroundSecondary: "#353739",
    backgroundTertiary: "#404244",
    border: "#404244",
    infoBackground: "#312E81",
    cardBackground: "#2A2C2E",
    searchBackground: "#353739",
    ratingColor: "#FBBF24",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 32,
  "3xl": 40,
  "4xl": 48,
  "5xl": 56,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 32,
  full: 9999,
};

export const Typography = {
  largeTitle: {
    fontSize: 28,
    fontWeight: "700" as const,
  },
  title: {
    fontSize: 20,
    fontWeight: "600" as const,
  },
  headline: {
    fontSize: 18,
    fontWeight: "600" as const,
  },
  h1: {
    fontSize: 28,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 24,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 20,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 18,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 15,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  caption: {
    fontSize: 13,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
