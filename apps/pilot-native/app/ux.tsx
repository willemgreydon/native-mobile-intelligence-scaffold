import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import { MetricCard } from "@/components/MetricCard";
import { tokens } from "@/theme/tokens";

const UX_STANDARDS = [
  { category: "Touch", label: "Minimum Touch Target", value: "44x44 pt (iOS) / 48x48 dp (Android)" },
  { category: "Touch", label: "Active State", value: "Visual feedback on every interactive element" },
  { category: "Touch", label: "Gesture Conflicts", value: "No conflicting pan and scroll gestures" },
  { category: "Typography", label: "Minimum Font Size", value: "11pt / 11sp — no smaller" },
  { category: "Typography", label: "Dynamic Type", value: "Support iOS Dynamic Type and Android font scale" },
  { category: "Typography", label: "Contrast Ratio", value: "4.5:1 minimum for body text" },
  { category: "Layout", label: "Safe Area", value: "No content behind status bar, home indicator, or notch" },
  { category: "Layout", label: "Keyboard Avoidance", value: "Input fields scroll above keyboard" },
  { category: "Layout", label: "Orientation", value: "Portrait baseline; tablet must support landscape" },
  { category: "Accessibility", label: "Screen Reader", value: "All interactive elements have accessibilityLabel" },
  { category: "Accessibility", label: "Focus Order", value: "Logical reading order for VoiceOver / TalkBack" },
  { category: "Accessibility", label: "Color Contrast", value: "Do not rely on color alone to convey state" },
  { category: "Motion", label: "Reduced Motion", value: "Respect reduceMotion preference — skip non-essential animations" },
  { category: "Navigation", label: "Back Navigation", value: "Every screen reachable by back gesture / button" },
  { category: "Navigation", label: "Deep Links", value: "All primary screens support deep link entry" },
];

const CATEGORIES = [...new Set(UX_STANDARDS.map((s) => s.category))];

export default function UXScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "UX Standards" }} />
      <AppShell>
        <View style={styles.intro}>
          <Text style={styles.introText}>
            Platform-native interaction standards for iOS and Android. These baselines apply to every
            screen in the project.
          </Text>
        </View>
        {CATEGORIES.map((category) => {
          const items = UX_STANDARDS.filter((s) => s.category === category);
          return (
            <View key={category} style={styles.section}>
              <SectionHeader label={category} />
              {items.map((item) => (
                <MetricCard
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  category={item.category}
                />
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
