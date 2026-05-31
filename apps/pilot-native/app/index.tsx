import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { Stack } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import { tokens } from "@/theme/tokens";

const SECTIONS = [
  {
    id: "ios",
    badge: "iOS",
    title: "iOS Readiness",
    description: "Signing, entitlements, privacy manifest, TestFlight",
    href: "/ios" as const,
  },
  {
    id: "android",
    badge: "Android",
    title: "Android Readiness",
    description: "Application ID, signing config, Play Store data safety",
    href: "/android" as const,
  },
  {
    id: "ux",
    badge: "Design",
    title: "UX Standards",
    description: "Native design system, interaction patterns, accessibility",
    href: "/ux" as const,
  },
  {
    id: "release",
    badge: "Release",
    title: "Release Operations",
    description: "Release runbook steps for iOS and Android submission",
    href: "/release" as const,
  },
  {
    id: "observability",
    badge: "Analytics",
    title: "Observability",
    description: "Event taxonomy, crash monitoring, analytics consent",
    href: "/observability" as const,
  },
  {
    id: "diagnostics",
    badge: "Device",
    title: "Device Diagnostics",
    description: "Live device info, OS version, app build metadata",
    href: "/diagnostics" as const,
  },
  {
    id: "docs",
    badge: "Docs",
    title: "Documentation Hub",
    description: "Full documentation library across all domains",
    href: "/docs" as const,
  },
] as const;

export default function HomeScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Intelligence", headerLargeTitle: true }} />
      <AppShell>
        <View style={styles.hero}>
          <View style={styles.badge}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeText}>Native Mobile Intelligence</Text>
          </View>
          <Text style={styles.heroTitle}>Scaffold Overview</Text>
          <Text style={styles.heroDescription}>
            iOS + Android intelligence system. Readiness checks, release ops, and observability
            baselines in one place.
          </Text>
        </View>

        <View style={styles.separator} />

        <SectionHeader label="Intelligence Domains" />

        {SECTIONS.map((section) => (
          <Link key={section.id} href={section.href} asChild>
            <Pressable
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
              accessibilityRole="button"
              accessibilityLabel={`${section.title}: ${section.description}`}
              accessibilityHint="Opens detail screen"
            >
              <View style={styles.cardHeader}>
                <View style={styles.cardBadge}>
                  <Text style={styles.cardBadgeText}>{section.badge}</Text>
                </View>
                <Text style={styles.cardArrow}>›</Text>
              </View>
              <Text style={styles.cardTitle}>{section.title}</Text>
              <Text style={styles.cardDescription} numberOfLines={2}>
                {section.description}
              </Text>
            </Pressable>
          </Link>
        ))}
      </AppShell>
    </>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingBottom: tokens.spacing.lg,
    gap: tokens.spacing.sm,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.spacing.xs,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.full,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xs,
    backgroundColor: tokens.colors.card,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: tokens.radius.full,
    backgroundColor: tokens.colors.accent,
  },
  badgeText: {
    fontSize: tokens.fontSize.xs,
    color: tokens.colors.muted,
    fontWeight: tokens.fontWeight.medium,
  },
  heroTitle: {
    fontSize: tokens.fontSize["3xl"],
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.foreground,
    letterSpacing: -0.5,
  },
  heroDescription: {
    fontSize: tokens.fontSize.base,
    color: tokens.colors.muted,
    lineHeight: tokens.fontSize.base * 1.6,
  },
  separator: {
    height: 1,
    backgroundColor: tokens.colors.border,
    marginBottom: tokens.spacing.lg,
  },
  card: {
    backgroundColor: tokens.colors.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.sm,
    gap: tokens.spacing.xs,
    minHeight: 88,
  },
  cardPressed: {
    opacity: 0.7,
    borderColor: tokens.colors.accent + "60",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardBadge: {
    backgroundColor: tokens.colors.accent + "18",
    borderWidth: 1,
    borderColor: tokens.colors.accent + "40",
    borderRadius: tokens.radius.md,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 3,
  },
  cardBadgeText: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.medium,
    color: tokens.colors.accent,
  },
  cardArrow: {
    fontSize: tokens.fontSize.xl,
    color: tokens.colors.border,
    fontWeight: tokens.fontWeight.regular,
  },
  cardTitle: {
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.foreground,
  },
  cardDescription: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.muted,
    lineHeight: tokens.fontSize.sm * 1.55,
  },
});
