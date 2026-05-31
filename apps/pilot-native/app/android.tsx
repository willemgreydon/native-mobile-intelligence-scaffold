import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import { ReadinessCard } from "@/components/ReadinessCard";
import { tokens } from "@/theme/tokens";
import { androidReadiness } from "@/features/readiness/readiness.data";

const CATEGORIES = [...new Set(androidReadiness.map((i) => i.category))];

export default function AndroidScreen() {
  const openCount = androidReadiness.filter((i) => i.status === "open").length;
  const total = androidReadiness.length;

  return (
    <>
      <Stack.Screen options={{ title: "Android Readiness" }} />
      <AppShell>
        <View style={styles.summary}>
          <Text style={styles.summaryCount}>
            {openCount}/{total}
          </Text>
          <Text style={styles.summaryLabel}>items open</Text>
        </View>

        {CATEGORIES.map((category) => {
          const items = androidReadiness.filter((i) => i.category === category);
          return (
            <View key={category} style={styles.section}>
              <SectionHeader label={category} />
              {items.map((item) => (
                <ReadinessCard key={item.id} item={item} />
              ))}
            </View>
          );
        })}
      </AppShell>
    </>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: tokens.spacing.xs,
    marginBottom: tokens.spacing.lg,
    backgroundColor: tokens.colors.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
  },
  summaryCount: {
    fontSize: tokens.fontSize["3xl"],
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.foreground,
  },
  summaryLabel: {
    fontSize: tokens.fontSize.base,
    color: tokens.colors.muted,
  },
  section: {
    marginBottom: tokens.spacing.md,
  },
});
