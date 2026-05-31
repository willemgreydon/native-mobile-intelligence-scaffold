export const tokens = {
  colors: {
    // World
    background: "#060608",
    ground: "#0d0d12",
    groundLine: "#1a1a24",
    track: "#0a0a0f",
    // Player
    player: "#a78bfa",
    playerGlow: "#7c3aed",
    playerTrail: "#4c1d95",
    // Obstacles
    obstacle: "#f43f5e",
    obstacleGlow: "#be123c",
    // UI
    foreground: "#f2f2f3",
    muted: "#52525b",
    mutedAlt: "#71717a",
    accent: "#a78bfa",
    accentDim: "#6d28d9",
    success: "#34d399",
    warning: "#fbbf24",
    danger: "#f43f5e",
    // Overlay
    overlay: "rgba(6,6,8,0.85)",
    overlayLight: "rgba(6,6,8,0.6)",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    "2xl": 48,
    "3xl": 64,
  },
  radius: {
    sm: 6,
    md: 10,
    lg: 16,
    xl: 24,
    full: 999,
  },
  fontSize: {
    xs: 11,
    sm: 13,
    base: 15,
    lg: 17,
    xl: 22,
    "2xl": 28,
    "3xl": 38,
    "4xl": 52,
    "5xl": 72,
  },
  fontWeight: {
    regular: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
    black: "900" as const,
  },
} as const;

export type Tokens = typeof tokens;
