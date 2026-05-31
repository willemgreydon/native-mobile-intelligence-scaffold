import { Platform } from "react-native";
import { tokens } from "./tokens";

export const theme = {
  ...tokens,
  typography: {
    heading1: {
      fontSize: tokens.fontSize["3xl"],
      fontWeight: tokens.fontWeight.bold,
      color: tokens.colors.foreground,
      letterSpacing: -0.5,
    },
    heading2: {
      fontSize: tokens.fontSize["2xl"],
      fontWeight: tokens.fontWeight.bold,
      color: tokens.colors.foreground,
      letterSpacing: -0.3,
    },
    heading3: {
      fontSize: tokens.fontSize.xl,
      fontWeight: tokens.fontWeight.semibold,
      color: tokens.colors.foreground,
    },
    body: {
      fontSize: tokens.fontSize.base,
      fontWeight: tokens.fontWeight.regular,
      color: tokens.colors.foreground,
      lineHeight: tokens.fontSize.base * 1.55,
    },
    caption: {
      fontSize: tokens.fontSize.sm,
      fontWeight: tokens.fontWeight.regular,
      color: tokens.colors.muted,
      lineHeight: tokens.fontSize.sm * 1.5,
    },
    label: {
      fontSize: tokens.fontSize.xs,
      fontWeight: tokens.fontWeight.medium,
      color: tokens.colors.muted,
      letterSpacing: 0.8,
      textTransform: "uppercase" as const,
    },
    code: {
      fontSize: tokens.fontSize.xs,
      fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
      color: tokens.colors.mutedAlt,
    },
  },
  shadows: {
    card: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
  },
} as const;

export type Theme = typeof theme;
