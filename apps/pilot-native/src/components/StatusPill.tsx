import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { tokens } from "@/theme/tokens";
import type { ReadinessStatus } from "@/features/readiness/readiness.data";

type StatusPillProps = {
  status: ReadinessStatus;
};

const STATUS_LABELS: Record<ReadinessStatus, string> = {
  complete: "Complete",
  pending: "Pending",
  open: "Open",
  required: "Required",
};

const STATUS_COLORS: Record<ReadinessStatus, string> = {
  complete: tokens.colors.success,
  pending: tokens.colors.warning,
  open: tokens.colors.muted,
  required: tokens.colors.error,
};

export function StatusPill({ status }: StatusPillProps) {
  const color = STATUS_COLORS[status];
  const label = STATUS_LABELS[status];

  return (
    <View
      style={[styles.pill, { borderColor: color + "40", backgroundColor: color + "15" }]}
      accessibilityLabel={`Status: ${label}`}
    >
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xs,
    borderRadius: tokens.radius.full,
    borderWidth: 1,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: tokens.radius.full,
  },
  label: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.medium,
  },
});
