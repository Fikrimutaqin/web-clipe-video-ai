export const COLORS = {
  primary: {
    DEFAULT: "#4F80FF",
    hover: "#3B71F7",
    foreground: "#FFFFFF",
    gradient: "linear-gradient(90deg, #4F80FF 0%, #2563EB 100%)",
  },
  background: {
    base: "#05070A",
    surface: "#121826",
    sidebar: "#090E1A",
  },
  neutral: {
    textPrimary: "#FFFFFF",
    textSecondary: "#94A3B8",
    border: "#1E293B",
  },
  brand: {
    cyan: "#22D3EE",
    blue: "#4F80FF",
  },
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
} as const;

export const FONT_SIZES = {
  xs: "12px",
  sm: "14px",
  base: "16px",
  lg: "18px",
  xl: "20px",
  "2xl": "24px",
  "3xl": "30px",
  "4xl": "36px",
} as const;

export const SPACING = {
  "0": "0",
  "1": "4px",
  "2": "8px",
  "3": "12px",
  "4": "16px",
  "5": "20px",
  "6": "24px",
  "8": "32px",
  "10": "40px",
  "12": "48px",
  "16": "64px",
} as const;

export const RADIUS = {
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  full: "9999px",
} as const;

export const SHADOWS = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  glow: "0 0 20px -5px #4F80FF",
  glowCyan: "0 0 20px -5px #22D3EE",
} as const;

export type DesignTokens = {
  COLORS: typeof COLORS;
  FONT_SIZES: typeof FONT_SIZES;
  SPACING: typeof SPACING;
  RADIUS: typeof RADIUS;
  SHADOWS: typeof SHADOWS;
};
