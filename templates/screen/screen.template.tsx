import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import { tokens } from "@/theme/tokens";

export default function __SCREEN_NAME__Screen() {
  return (
    <>
      <Stack.Screen options={{ title: "__SCREEN_TITLE__" }} />
      <AppShell>
        <View style={styles.intro}>
          <Text style={styles.introText} accessibilityRole="header">
            __SCREEN_TITLE__
          </Text>
          <Text style={styles.description}>
            Describe what this screen shows.
          </Text>
        </View>

        <SectionHeader label="Section" />
        {/* Add content here */}
      </AppShell>
    </>
  );
}

const styles = StyleSheet.create({
  intro: {
    backgroundColor: tokens.colors.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.lg,
    gap: tokens.spacing.sm,
  },
  introText: {
    fontSize: tokens.fontSize["2xl"],
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.foreground,
  },
  description: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.muted,
    lineHeight: tokens.fontSize.sm * 1.6,
  },
});
