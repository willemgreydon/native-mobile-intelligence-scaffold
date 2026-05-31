export const tokens = {
  colors: {
    background: "#0a0a0b",
    card: "#111118",
    foreground: "#f2f2f3",
    muted: "#71717a",
    border: "#1e1e26",
    accent: "#6366f1",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 6, md: 10, lg: 16, full: 999 },
  fontSize: { xs: 11, sm: 13, base: 15, lg: 17, xl: 20, "2xl": 24, "3xl": 30 },
  fontWeight: {
    regular: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
  },
} as const;
