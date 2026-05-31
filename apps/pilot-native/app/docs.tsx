import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import { tokens } from "@/theme/tokens";
import { docSections } from "@/features/docs/docs.data";

export default function DocsScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Documentation Hub" }} />
      <AppShell>
        <View style={styles.intro}>
          <Text style={styles.introText}>
            Full documentation library for this scaffold. Browse in the repository under the paths
            shown on each card.
          </Text>
        </View>

        <SectionHeader
          label="Documentation Library"
          description="All docs are in the repository root under docs/"
        />

        {docSections.map((section) => (
          <View key={section.id} style={styles.card} accessibilityRole="none">
            <View style={styles.cardHeader}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{section.badge}</Text>
              </View>
            </View>
            <Text style={styles.title}>{section.title}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {section.description}
            </Text>
            <View style={styles.itemsRow}>
              {section.items.map((item) => (
                <View key={item} style={styles.item}>
                  <Text style={styles.itemText}>{item}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.path}>{section.path}</Text>
          </View>
        ))}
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
  card: {
    backgroundColor: tokens.colors.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.sm,
    gap: tokens.spacing.xs,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  badge: {
    backgroundColor: tokens.colors.accent + "18",
    borderWidth: 1,
    borderColor: tokens.colors.accent + "40",
    borderRadius: tokens.radius.md,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.medium,
    color: tokens.colors.accent,
  },
  title: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.foreground,
  },
  description: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.muted,
    lineHeight: tokens.fontSize.sm * 1.5,
  },
  itemsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: tokens.spacing.xs,
    marginTop: tokens.spacing.xs,
  },
  item: {
    backgroundColor: tokens.colors.backgroundAlt,
    borderRadius: tokens.radius.sm,
    paddingHorizontal: tokens.spacing.xs + 2,
    paddingVertical: 2,
  },
  itemText: {
    fontSize: tokens.fontSize.xs,
    color: tokens.colors.mutedAlt,
  },
  path: {
    fontSize: tokens.fontSize.xs,
    color: tokens.colors.muted + "80",
    fontFamily: "monospace",
    marginTop: tokens.spacing.xs,
  },
});
