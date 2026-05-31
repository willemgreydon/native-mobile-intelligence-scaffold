import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { tokens } from "@/theme/tokens";
import { StatusPill } from "./StatusPill";
import type { ReadinessItem } from "@/features/readiness/readiness.data";

type ReadinessCardProps = {
  item: ReadinessItem;
};

export function ReadinessCard({ item }: ReadinessCardProps) {
  return (
    <View style={styles.card} accessibilityRole="none">
      <View style={styles.header}>
        <Text style={styles.label} numberOfLines={1} adjustsFontSizeToFit>
          {item.label}
        </Text>
        <StatusPill status={item.status} />
      </View>
      <Text style={styles.description} numberOfLines={2}>
        {item.description}
      </Text>
      <View style={styles.categoryRow}>
        <Text style={styles.category}>{item.category}</Text>
      </View>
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
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: tokens.spacing.sm,
  },
  label: {
    flex: 1,
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.foreground,
  },
  description: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.muted,
    lineHeight: tokens.fontSize.sm * 1.55,
  },
  categoryRow: {
    marginTop: tokens.spacing.xs,
  },
  category: {
    fontSize: tokens.fontSize.xs,
    color: tokens.colors.accent,
    fontWeight: tokens.fontWeight.medium,
    letterSpacing: 0.4,
  },
});
