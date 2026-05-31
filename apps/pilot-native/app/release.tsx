import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import { MetricCard } from "@/components/MetricCard";
import { tokens } from "@/theme/tokens";

const RELEASE_STEPS = [
  { category: "Preparation", label: "Version bump", value: "Increment version and build number in app.json / build.gradle" },
  { category: "Preparation", label: "Changelog", value: "Update CHANGELOG.md with release notes for this version" },
  { category: "Preparation", label: "Feature freeze", value: "No new features merged after release cut" },
  { category: "iOS Build", label: "Archive build", value: "Product > Archive in Xcode with Release scheme" },
  { category: "iOS Build", label: "Validate", value: "Validate archive in Xcode Organizer before upload" },
  { category: "iOS Build", label: "Upload to ASC", value: "Distribute to App Store Connect via Xcode Organizer" },
  { category: "iOS Distribution", label: "TestFlight test", value: "Minimum 2 internal testers must confirm core flows" },
  { category: "iOS Distribution", label: "External review", value: "Submit for App Store review with release notes" },
  { category: "Android Build", label: "AAB build", value: "./gradlew bundleRelease — signed with release keystore" },
  { category: "Android Build", label: "AAB verify", value: "Verify signing with: bundletool check-aapt2" },
  { category: "Android Distribution", label: "Internal track", value: "Upload AAB to Google Play internal testing" },
  { category: "Android Distribution", label: "Promote to production", value: "Staged rollout 10% → 25% → 50% → 100%" },
  { category: "Post-release", label: "Monitor crashes", value: "Watch Crashlytics / Sentry for 48h after rollout" },
  { category: "Post-release", label: "Monitor ANR", value: "Check Android vitals ANR rate in Play Console" },
  { category: "Post-release", label: "Tag git release", value: "Create git tag v{version} and push to origin" },
];

const CATEGORIES = [...new Set(RELEASE_STEPS.map((s) => s.category))];

export default function ReleaseScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Release Operations" }} />
      <AppShell>
        <View style={styles.intro}>
          <Text style={styles.introText}>
            Follow this runbook for every iOS and Android release cycle. Do not skip steps.
          </Text>
        </View>
        {CATEGORIES.map((category) => {
          const steps = RELEASE_STEPS.filter((s) => s.category === category);
          return (
            <View key={category} style={styles.section}>
              <SectionHeader label={category} />
              {steps.map((step, i) => (
                <MetricCard
                  key={step.label}
                  label={`${i + 1}. ${step.label}`}
                  value={step.value}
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
