import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import { MetricCard } from "@/components/MetricCard";
import { tokens } from "@/theme/tokens";
import { getDeviceDiagnostics } from "@/features/diagnostics/deviceDiagnostics";

const CATEGORIES = ["Device", "Platform", "Application"];

export default function DiagnosticsScreen() {
  const diagnostics = getDeviceDiagnostics();

  return (
    <>
      <Stack.Screen options={{ title: "Device Diagnostics" }} />
      <AppShell>
        <View style={styles.intro}>
          <Text style={styles.introText}>
            Live device and application metadata. Useful for debugging and verifying environment
            during development.
          </Text>
        </View>
        {CATEGORIES.map((category) => {
          const items = diagnostics.filter((d) => d.category === category);
          if (items.length === 0) return null;
          return (
            <View key={category} style={styles.section}>
              <SectionHeader label={category} />
              {items.map((item) => (
                <MetricCard key={item.id} label={item.label} value={item.value} />
              ))}
            </View>
          );
        })}
      </AppShell>
    </>
  );
}

const styles = StyleSheet.create({
  intro: {
    marginBottom: tokens.spacing.lg,
    backgroundColor: tokens.colors.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
  },
  introText: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.muted,
    lineHeight: tokens.fontSize.sm * 1.6,
  },
  section: {
    marginBottom: tokens.spacing.md,
  },
});
