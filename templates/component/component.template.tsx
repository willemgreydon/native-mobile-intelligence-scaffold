import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { tokens } from "@/theme/tokens";

type __COMPONENT_NAME__Props = {
  label: string;
  description?: string;
};

export function __COMPONENT_NAME__({ label, description }: __COMPONENT_NAME__Props) {
  return (
    <View style={styles.container} accessibilityRole="none">
      <Text style={styles.label}>{label}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: tokens.colors.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
  },
  label: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.foreground,
  },
  description: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.muted,
    marginTop: tokens.spacing.xs,
  },
});
