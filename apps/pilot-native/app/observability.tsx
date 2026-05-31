import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import { MetricCard } from "@/components/MetricCard";
import { tokens } from "@/theme/tokens";

const OBS_ITEMS = [
  { category: "Crash Monitoring", label: "SDK", value: "Crashlytics or Sentry integrated and initialized on app start" },
  { category: "Crash Monitoring", label: "User identification", value: "Anonymous user ID attached to crash reports" },
  { category: "Crash Monitoring", label: "Alert threshold", value: "Crash-free sessions alert set at < 99.5%" },
  { category: "Analytics", label: "Event baseline", value: "app_open, screen_view, app_background events firing" },
  { category: "Analytics", label: "Event taxonomy", value: "All events follow docs/analytics/event-taxonomy.md schema" },
  { category: "Analytics", label: "Consent gate", value: "Analytics disabled until user grants consent (iOS ATT / Android)" },
  { category: "Analytics", label: "Parameter schema", value: "No PII in event parameters — user_id is always hashed" },
  { category: "Performance", label: "App start time", value: "Cold start < 2s on mid-range device" },
  { category: "Performance", label: "Frame rate", value: "UI thread never blocked for > 16ms" },
  { category: "Performance", label: "Memory", value: "No memory leaks in navigation transitions" },
  { category: "Network", label: "API error logging", value: "4xx and 5xx responses logged with request context" },
  { category: "Network", label: "Timeout handling", value: "All API calls have explicit timeout and error state" },
];

const CATEGORIES = [...new Set(OBS_ITEMS.map((s) => s.category))];

export default function ObservabilityScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Observability" }} />
      <AppShell>
        <View style={styles.intro}>
          <Text style={styles.introText}>
            Observability baselines for crash monitoring, analytics instrumentation, and performance.
            All items must be verified before first store submission.
          </Text>
        </View>
        {CATEGORIES.map((category) => {
          const items = OBS_ITEMS.filter((s) => s.category === category);
          return (
            <View key={category} style={styles.section}>
              <SectionHeader label={category} />
              {items.map((item) => (
                <MetricCard key={item.label} label={item.label} value={item.value} />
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
