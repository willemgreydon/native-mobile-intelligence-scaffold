import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { tokens } from "@/theme/tokens";

type MetricCardProps = {
  label: string;
  value: string;
  category?: string;
};

export function MetricCard({ label, value, category }: MetricCardProps) {
  return (
    <View style={styles.card} accessibilityRole="none" accessibilityLabel={`${label}: ${value}`}>
      {category ? (
        <Text style={styles.category}>{category.toUpperCase()}</Text>
      ) : null}
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.colors.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
    gap: tokens.spacing.xs,
    marginBottom: tokens.spacing.sm,
  },
  category: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.medium,
    color: tokens.colors.accent,
    letterSpacing: 0.8,
  },
  label: {
    fontSize: tokens.fontSize.sm,
    fontWeight: tokens.fontWeight.medium,
    color: tokens.colors.muted,
  },
  value: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.foreground,
    lineHeight: tokens.fontSize.base * 1.4,
  },
});
