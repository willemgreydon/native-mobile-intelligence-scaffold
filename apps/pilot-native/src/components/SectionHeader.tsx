import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { tokens } from "@/theme/tokens";

type SectionHeaderProps = {
  label: string;
  description?: string;
};

export function SectionHeader({ label, description }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label} accessibilityRole="header">
        {label.toUpperCase()}
      </Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: tokens.spacing.md,
    gap: tokens.spacing.xs,
  },
  label: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.muted,
    letterSpacing: 1,
  },
  description: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.muted,
    lineHeight: tokens.fontSize.sm * 1.5,
  },
});
